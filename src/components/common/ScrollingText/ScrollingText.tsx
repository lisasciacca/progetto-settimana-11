import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import styles from './ScrollingText.module.css'

const delayBeforeScrollMilliseconds = 3000
const pauseAtEndMilliseconds = 2000
const scrollSpeedPixelsPerSecond = 40
const loopGapPixels = 32
const reducedMotionMediaQuery = '(prefers-reduced-motion: reduce)'
const cardSelector = '[data-navigable-card]'

interface ScrollingTextProps {
  children: ReactNode
  // Changes when the text changes, so the scrolling is measured again
  scrollKey: string | number
  // On a card the text scrolls in a loop, only while the card has the mouse over it or the focus inside
  playOnHover?: boolean
}

// One line of text: when it is too long for its space it scrolls.
// By default it waits 3 seconds and goes to the end; with playOnHover it loops while the card is hovered or focused
function ScrollingText({ children, scrollKey, playOnHover = false }: ScrollingTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const text = textRef.current
    if (container === null || text === null) {
      return
    }

    const hostCard = playOnHover ? container.closest(cardSelector) : null
    let scrollAnimation: Animation | undefined
    let loopCopy: HTMLSpanElement | undefined
    let isHovered = false
    let isFocused = false

    const stopScrolling = () => {
      scrollAnimation?.cancel()
      scrollAnimation = undefined
      loopCopy?.remove()
      loopCopy = undefined
      container.classList.remove(styles.scrollingTextActive)
      text.classList.remove(styles.scrollingTextMoving)
    }

    const getHiddenWidth = () => text.offsetWidth - container.clientWidth

    const startScrollingOnce = () => {
      const hiddenWidth = getHiddenWidth()
      if (hiddenWidth <= 0) {
        return
      }

      const scrollMilliseconds = (hiddenWidth / scrollSpeedPixelsPerSecond) * 1000
      const cycleMilliseconds = delayBeforeScrollMilliseconds + scrollMilliseconds + pauseAtEndMilliseconds

      container.classList.add(styles.scrollingTextActive)
      text.classList.add(styles.scrollingTextMoving)
      scrollAnimation = text.animate(
        [
          { transform: 'translateX(0)', offset: 0 },
          { transform: 'translateX(0)', offset: delayBeforeScrollMilliseconds / cycleMilliseconds },
          { transform: `translateX(${-hiddenWidth}px)`, offset: (delayBeforeScrollMilliseconds + scrollMilliseconds) / cycleMilliseconds },
          { transform: `translateX(${-hiddenWidth}px)`, offset: 1 },
        ],
        { duration: cycleMilliseconds, iterations: Infinity, easing: 'linear' },
      )
    }

    // The text is followed by a copy of itself, so when the first one is gone the second takes its place
    const startScrollingInLoop = () => {
      if (getHiddenWidth() <= 0) {
        return
      }

      const loopDistance = text.offsetWidth + loopGapPixels
      loopCopy = document.createElement('span')
      loopCopy.setAttribute('aria-hidden', 'true')
      loopCopy.style.marginLeft = `${loopGapPixels}px`
      loopCopy.textContent = text.textContent

      container.classList.add(styles.scrollingTextActive)
      text.classList.add(styles.scrollingTextMoving)
      text.append(loopCopy)
      scrollAnimation = text.animate(
        [{ transform: 'translateX(0)' }, { transform: `translateX(${-loopDistance}px)` }],
        { duration: (loopDistance / scrollSpeedPixelsPerSecond) * 1000, iterations: Infinity, easing: 'linear' },
      )
    }

    const updateScrolling = () => {
      stopScrolling()

      if (window.matchMedia(reducedMotionMediaQuery).matches) {
        return
      }

      if (!playOnHover) {
        startScrollingOnce()
      } else if (isHovered || isFocused) {
        startScrollingInLoop()
      }
    }

    const handleMouseEnter = () => {
      isHovered = true
      updateScrolling()
    }
    const handleMouseLeave = () => {
      isHovered = false
      updateScrolling()
    }
    const handleFocusIn = () => {
      isFocused = true
      updateScrolling()
    }
    const handleFocusOut = (event: Event) => {
      const nextFocusedElement = event instanceof FocusEvent ? event.relatedTarget : null
      if (nextFocusedElement instanceof Node && hostCard?.contains(nextFocusedElement)) {
        return
      }
      isFocused = false
      updateScrolling()
    }

    if (hostCard !== null) {
      hostCard.addEventListener('mouseenter', handleMouseEnter)
      hostCard.addEventListener('mouseleave', handleMouseLeave)
      hostCard.addEventListener('focusin', handleFocusIn)
      hostCard.addEventListener('focusout', handleFocusOut)
    }

    // The width changes when the window is resized, so the text is measured again
    const resizeObserver = new ResizeObserver(updateScrolling)
    resizeObserver.observe(container)

    return () => {
      hostCard?.removeEventListener('mouseenter', handleMouseEnter)
      hostCard?.removeEventListener('mouseleave', handleMouseLeave)
      hostCard?.removeEventListener('focusin', handleFocusIn)
      hostCard?.removeEventListener('focusout', handleFocusOut)
      resizeObserver.disconnect()
      stopScrolling()
    }
  }, [scrollKey, playOnHover])

  return (
    <span ref={containerRef} className={styles.scrollingText}>
      <span ref={textRef}>{children}</span>
    </span>
  )
}

export default ScrollingText
