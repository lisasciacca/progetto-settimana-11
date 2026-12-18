import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'

interface CarouselProps {
  label: string
  children: ReactNode
}

const scrollFractionPerClick = 0.8

function Carousel({ label, children }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollButtons = useCallback(() => {
    const trackElement = trackRef.current
    if (trackElement === null) {
      return
    }

    const maxScrollLeft = trackElement.scrollWidth - trackElement.clientWidth
    setCanScrollLeft(trackElement.scrollLeft > 1)
    setCanScrollRight(trackElement.scrollLeft < maxScrollLeft - 1)
  }, [])

  useEffect(() => {
    const trackElement = trackRef.current
    if (trackElement === null) {
      return
    }

    updateScrollButtons()
    const resizeObserver = new ResizeObserver(updateScrollButtons)
    resizeObserver.observe(trackElement)

    return () => resizeObserver.disconnect()
  }, [children, updateScrollButtons])

  const scrollByDirection = (direction: -1 | 1) => {
    const trackElement = trackRef.current
    if (trackElement !== null) {
      trackElement.scrollBy({ left: direction * trackElement.clientWidth * scrollFractionPerClick })
    }
  }

  return (
    <div className="carousel" role="group" aria-label={label}>
      <ul className="carousel-track" ref={trackRef} onScroll={updateScrollButtons}>
        {children}
      </ul>
      {canScrollLeft && (
        <button
          type="button"
          className="carousel-arrow carousel-arrow-left"
          aria-label="Scorri a sinistra"
          onClick={() => scrollByDirection(-1)}
        >
          <LuChevronLeft aria-hidden="true" />
        </button>
      )}
      {canScrollRight && (
        <button
          type="button"
          className="carousel-arrow carousel-arrow-right"
          aria-label="Scorri a destra"
          onClick={() => scrollByDirection(1)}
        >
          <LuChevronRight aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default Carousel
