import { useEffect, useState } from 'react'
import type { FocusEvent } from 'react'
import { LuChevronLeft, LuChevronRight, LuPause, LuPlay } from 'react-icons/lu'
import { heroArtistIds } from '../../../data/heroArtists'
import HeroSlide from '../HeroSlide'
import styles from './HeroBanner.module.css'

const slideDurationMilliseconds = 7000

function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0)
  // The artists are loaded only when they are about to be shown, to avoid many requests at once
  const [furthestIndexReached, setFurthestIndexReached] = useState(0)
  const [isPausedByUser, setIsPausedByUser] = useState(false)
  const [isUserInside, setIsUserInside] = useState(false)

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isRotating = !isPausedByUser && !isUserInside && !prefersReducedMotion
  const slidesCount = heroArtistIds.length

  useEffect(() => {
    if (!isRotating) {
      return
    }

    const nextSlideTimeout = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slidesCount)
    }, slideDurationMilliseconds)

    return () => {
      window.clearTimeout(nextSlideTimeout)
    }
  }, [isRotating, activeIndex, slidesCount])

  useEffect(() => {
    setFurthestIndexReached((currentIndex) => Math.max(currentIndex, activeIndex))
  }, [activeIndex])

  const goToSlide = (slideIndex: number) => {
    setActiveIndex((slideIndex + slidesCount) % slidesCount)
  }

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsUserInside(false)
    }
  }

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Artisti consigliati da MusicHaze"
      onMouseEnter={() => setIsUserInside(true)}
      onMouseLeave={() => setIsUserInside(false)}
      onFocus={() => setIsUserInside(true)}
      onBlur={handleBlur}
    >
      <div className={styles.heroSlides} aria-live={isRotating ? 'off' : 'polite'}>
        {heroArtistIds.map((artistId, slideIndex) => (
          <HeroSlide
            key={artistId}
            artistId={artistId}
            slideNumber={slideIndex + 1}
            slidesCount={slidesCount}
            isActive={slideIndex === activeIndex}
            shouldLoad={slideIndex <= furthestIndexReached + 1}
          />
        ))}
      </div>

      <button
        type="button"
        className={`${styles.heroArrow} ${styles.heroArrowPrevious}`}
        aria-label="Artista precedente"
        onClick={() => goToSlide(activeIndex - 1)}
      >
        <LuChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`${styles.heroArrow} ${styles.heroArrowNext}`}
        aria-label="Artista successivo"
        onClick={() => goToSlide(activeIndex + 1)}
      >
        <LuChevronRight aria-hidden="true" />
      </button>

      <div className={styles.heroControls}>
        {heroArtistIds.map((artistId, slideIndex) => (
          <button
            key={artistId}
            type="button"
            className={slideIndex === activeIndex ? `${styles.heroDot} ${styles.heroDotActive}` : styles.heroDot}
            aria-label={`Vai all'artista ${slideIndex + 1} di ${slidesCount}`}
            aria-current={slideIndex === activeIndex}
            onClick={() => goToSlide(slideIndex)}
          >
            <span className={styles.heroDotMark} />
          </button>
        ))}
        {!prefersReducedMotion && (
          <button
            type="button"
            className={styles.heroPause}
            aria-label={isPausedByUser ? 'Riprendi lo scorrimento' : 'Metti in pausa lo scorrimento'}
            onClick={() => setIsPausedByUser((currentValue) => !currentValue)}
          >
            {isPausedByUser ? (
              <LuPlay aria-hidden="true" fill="currentColor" />
            ) : (
              <LuPause aria-hidden="true" fill="currentColor" />
            )}
          </button>
        )}
      </div>
    </section>
  )
}

export default HeroBanner
