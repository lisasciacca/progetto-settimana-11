import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import styles from './ScrollingText.module.css'

const delayBeforeScrollMilliseconds = 3000
const pauseAtEndMilliseconds = 2000
const scrollSpeedPixelsPerSecond = 40
const reducedMotionMediaQuery = '(prefers-reduced-motion: reduce)'

interface ScrollingTextProps {
  children: ReactNode
  // Changes when the text changes, so the scrolling is measured again
  scrollKey: string | number
}

// One line of text: when it is too long for its space it waits 3 seconds, then scrolls to the end
function ScrollingText({ children, scrollKey }: ScrollingTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const text = textRef.current
    if (container === null || text === null) {
      return
    }

    let scrollAnimation: Animation | undefined

    const stopScrolling = () => {
      scrollAnimation?.cancel()
      scrollAnimation = undefined
      container.classList.remove(styles.scrollingTextActive)
      text.classList.remove(styles.scrollingTextMoving)
    }

    const updateScrolling = () => {
      stopScrolling()

      const hiddenWidth = text.offsetWidth - container.clientWidth
      const canScroll = !window.matchMedia(reducedMotionMediaQuery).matches
      if (!canScroll || hiddenWidth <= 0) {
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

    // The width changes when the window is resized, so the text is measured again
    const resizeObserver = new ResizeObserver(updateScrolling)
    resizeObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      stopScrolling()
    }
  }, [scrollKey])

  return (
    <span ref={containerRef} className={styles.scrollingText}>
      <span ref={textRef}>{children}</span>
    </span>
  )
}

export default ScrollingText
