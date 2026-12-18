import { Children, isValidElement, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import styles from './Carousel.module.css'

interface CarouselProps {
  label: string
  children: ReactNode
  // For lists that fill up while the person listens: the cards start from the left and fade in when they are added
  isGrowingList?: boolean
}

const scrollFractionPerClick = 0.8
const idleMillisecondsBeforeRotating = 150

function getItemStride(trackElement: HTMLElement): number {
  const firstItem = trackElement.children[0] as HTMLElement
  const secondItem = trackElement.children[1] as HTMLElement | undefined

  return secondItem === undefined ? firstItem.offsetWidth : secondItem.offsetLeft - firstItem.offsetLeft
}

function Carousel({ label, children, isGrowingList = false }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [canScroll, setCanScroll] = useState(false)
  // How many items have been moved from the front to the back of the list (negative: from the back to the front)
  const [rotation, setRotation] = useState(0)
  const pendingScrollLeftRef = useRef<number | null>(null)
  const pendingScrollAfterRotationRef = useRef(0)
  const lastScrollLeftRef = useRef(0)
  const scrollDirectionRef = useRef(0)
  const idleTimeoutRef = useRef<number | undefined>(undefined)

  const items = Children.toArray(children)
  const itemCount = items.length
  const normalizedRotation = itemCount === 0 ? 0 : ((rotation % itemCount) + itemCount) % itemCount
  const rotatedItems = [...items.slice(normalizedRotation), ...items.slice(0, normalizedRotation)]

  const updateCanScroll = useCallback(() => {
    const trackElement = trackRef.current
    if (trackElement !== null) {
      setCanScroll(trackElement.scrollWidth > trackElement.clientWidth + 1)
    }
  }, [])

  useEffect(() => {
    const trackElement = trackRef.current
    if (trackElement === null) {
      return
    }

    updateCanScroll()
    const resizeObserver = new ResizeObserver(updateCanScroll)
    resizeObserver.observe(trackElement)

    return () => resizeObserver.disconnect()
  }, [itemCount, updateCanScroll])

  useEffect(() => () => window.clearTimeout(idleTimeoutRef.current), [])

  // After the list is rotated, set the scroll position that keeps the same cards on screen
  useLayoutEffect(() => {
    const trackElement = trackRef.current
    if (trackElement === null || pendingScrollLeftRef.current === null) {
      return
    }

    trackElement.style.scrollBehavior = 'auto'
    trackElement.scrollLeft = pendingScrollLeftRef.current
    trackElement.style.scrollBehavior = ''
    pendingScrollLeftRef.current = null
    lastScrollLeftRef.current = trackElement.scrollLeft
    scrollDirectionRef.current = 0

    if (pendingScrollAfterRotationRef.current !== 0) {
      trackElement.scrollBy({ left: pendingScrollAfterRotationRef.current })
      pendingScrollAfterRotationRef.current = 0
    }
  }, [rotation])

  // Moves the items already scrolled past to the back of the list
  const rotateForward = (maximumItemsToMove = Infinity): boolean => {
    const trackElement = trackRef.current
    if (trackElement === null || pendingScrollLeftRef.current !== null) {
      return false
    }

    const itemStride = getItemStride(trackElement)
    const itemsToMove = Math.min(Math.floor((trackElement.scrollLeft + 1) / itemStride), maximumItemsToMove)
    if (itemsToMove < 1) {
      return false
    }

    pendingScrollLeftRef.current = trackElement.scrollLeft - itemsToMove * itemStride
    setRotation((currentRotation) => currentRotation + itemsToMove)
    return true
  }

  // Moves the items hidden on the right to the front of the list
  const rotateBackward = (maximumItemsToMove = Infinity): boolean => {
    const trackElement = trackRef.current
    if (trackElement === null || pendingScrollLeftRef.current !== null) {
      return false
    }

    const itemStride = getItemStride(trackElement)
    const hiddenWidthOnTheRight = trackElement.scrollWidth - trackElement.clientWidth - trackElement.scrollLeft
    const itemsToMove = Math.min(Math.floor((hiddenWidthOnTheRight + 1) / itemStride), maximumItemsToMove)
    if (itemsToMove < 1) {
      return false
    }

    pendingScrollLeftRef.current = trackElement.scrollLeft + itemsToMove * itemStride
    setRotation((currentRotation) => currentRotation - itemsToMove)
    return true
  }

  const scrollByDirection = (direction: -1 | 1) => {
    const trackElement = trackRef.current
    if (trackElement === null) {
      return
    }

    const scrollStep = direction * trackElement.clientWidth * scrollFractionPerClick
    const hiddenWidthOnTheRight = trackElement.scrollWidth - trackElement.clientWidth - trackElement.scrollLeft
    const isNearEdge = direction === 1 ? hiddenWidthOnTheRight < Math.abs(scrollStep) + 1 : trackElement.scrollLeft < Math.abs(scrollStep) + 1
    const hasRotated = isNearEdge && (direction === 1 ? rotateForward() : rotateBackward())

    if (hasRotated) {
      pendingScrollAfterRotationRef.current = scrollStep
    } else {
      trackElement.scrollBy({ left: scrollStep })
    }
  }

  // While the person scrolls by hand the list stays still; it is rotated only when the scrolling stops
  const rotateAfterScrollingStops = () => {
    const trackElement = trackRef.current
    if (trackElement === null) {
      return
    }

    const hiddenWidthOnTheRight = trackElement.scrollWidth - trackElement.clientWidth - trackElement.scrollLeft

    if (scrollDirectionRef.current > 0 && hiddenWidthOnTheRight < trackElement.clientWidth * 0.5) {
      rotateForward()
    } else if (scrollDirectionRef.current < 0 && trackElement.scrollLeft < trackElement.clientWidth * 0.5) {
      rotateBackward()
    }
    scrollDirectionRef.current = 0
  }

  // The first swipe towards an edge would have nothing to scroll and would be lost: when a finger touches the track
  // near an edge, half of the cards on the other side are moved to this one, so there is room on both sides
  const makeRoomOnBothSides = () => {
    const trackElement = trackRef.current
    if (trackElement === null || !canScroll) {
      return
    }

    const hiddenWidthOnTheLeft = trackElement.scrollLeft
    const hiddenWidthOnTheRight = trackElement.scrollWidth - trackElement.clientWidth - trackElement.scrollLeft
    const halfOfTheItems = (hiddenWidth: number) => Math.floor(hiddenWidth / 2 / getItemStride(trackElement))

    if (hiddenWidthOnTheLeft < trackElement.clientWidth * 0.5 && hiddenWidthOnTheRight > trackElement.clientWidth) {
      rotateBackward(halfOfTheItems(hiddenWidthOnTheRight))
    } else if (hiddenWidthOnTheRight < trackElement.clientWidth * 0.5 && hiddenWidthOnTheLeft > trackElement.clientWidth) {
      rotateForward(halfOfTheItems(hiddenWidthOnTheLeft))
    }
  }

  const handleScroll = () => {
    const trackElement = trackRef.current
    if (trackElement === null) {
      return
    }

    const scrolledDistance = trackElement.scrollLeft - lastScrollLeftRef.current
    lastScrollLeftRef.current = trackElement.scrollLeft
    if (scrolledDistance !== 0) {
      scrollDirectionRef.current = Math.sign(scrolledDistance)
    }

    window.clearTimeout(idleTimeoutRef.current)
    idleTimeoutRef.current = window.setTimeout(rotateAfterScrollingStops, idleMillisecondsBeforeRotating)
  }

  return (
    <div className={styles.carousel} role="group" aria-label={label}>
      <ul
        className={isGrowingList ? `${styles.carouselTrack} ${styles.carouselTrackGrowing}` : styles.carouselTrack}
        ref={trackRef}
        onScroll={handleScroll}
        onTouchStart={makeRoomOnBothSides}
      >
        {rotatedItems.map((item, itemIndex) => (
          <li key={isValidElement(item) && item.key !== null ? item.key : itemIndex} className={styles.carouselItemCard}>
            {item}
          </li>
        ))}
      </ul>
      {canScroll && (
        <>
          <button
            type="button"
            className={`${styles.carouselArrow} ${styles.carouselArrowLeft}`}
            aria-label="Scorri a sinistra"
            onClick={() => scrollByDirection(-1)}
          >
            <LuChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.carouselArrow} ${styles.carouselArrowRight}`}
            aria-label="Scorri a destra"
            onClick={() => scrollByDirection(1)}
          >
            <LuChevronRight aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  )
}

export default Carousel
