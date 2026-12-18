import { useEffect, useRef } from 'react'
import { LuTrash2, LuX } from 'react-icons/lu'
import type { Song } from '../../../types/music'
import { formatTrackTime } from '../../../utils/formatDuration'
import CoverImage from '../../common/CoverImage'
import ExplicitBadge from '../../common/ExplicitBadge'
import ScrollingText from '../../common/ScrollingText'
import styles from './QueuePanel.module.css'

interface QueuePanelProps {
  queue: Song[]
  currentSongIndex: number
  upcomingSongIndexes: number[]
  onSelectSong: (songIndex: number) => void
  onRemoveSong: (songIndex: number) => void
  onClearQueue: () => void
  onClose: () => void
}

function QueuePanel({ queue, currentSongIndex, upcomingSongIndexes, onSelectSong, onRemoveSong, onClearQueue, onClose }: QueuePanelProps) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const currentSongButtonRef = useRef<HTMLButtonElement>(null)

  // Moves the focus into the queue when it opens and gives it back to the previous element when it closes
  useEffect(() => {
    const previouslyFocusedElement = document.activeElement
    currentSongButtonRef.current?.focus()

    return () => {
      if (previouslyFocusedElement instanceof HTMLElement && document.contains(previouslyFocusedElement)) {
        previouslyFocusedElement.focus()
      }
    }
  }, [])

  const currentSong = queue[currentSongIndex]

  return (
    <aside className={styles.queuePanel} id="queue-panel" aria-label="Coda di riproduzione">
      <div className={styles.queuePanelHeader}>
        <h2 className={styles.queuePanelTitle}>Coda</h2>
        <button type="button" className={styles.queuePanelClose} aria-label="Chiudi la coda" onClick={onClose}>
          <LuX aria-hidden="true" />
        </button>
      </div>

      <h3 className={styles.queuePanelLabel}>In riproduzione</h3>
      <ul className={styles.queuePanelList}>
        <li>
          <button
            ref={currentSongButtonRef}
            type="button"
            className={`${styles.queuePanelItem} ${styles.queuePanelItemCurrent}`}
            onClick={() => onSelectSong(currentSongIndex)}
          >
            <CoverImage className={styles.queuePanelCover} src={currentSong.album.cover_medium} alt="" />
            <span className={styles.queuePanelText}>
              <span className={styles.queuePanelSongTitle}>
                <ScrollingText scrollKey={currentSong.id}>{currentSong.title}</ScrollingText>
              </span>
              <span className={styles.queuePanelSongArtist}>
                {currentSong.explicit_lyrics && <ExplicitBadge />}
                {currentSong.artist.name}
              </span>
            </span>
            <span className={styles.queuePanelDuration}>{formatTrackTime(currentSong.duration)}</span>
          </button>
        </li>
      </ul>

      <div className={styles.queuePanelUpcomingHeader}>
        <h3 className={styles.queuePanelLabel}>Prossimi</h3>
        {upcomingSongIndexes.length > 0 && (
          <button type="button" className={styles.queuePanelClear} onClick={onClearQueue}>
            <LuTrash2 aria-hidden="true" />
            Svuota coda
          </button>
        )}
      </div>
      {upcomingSongIndexes.length === 0 ? (
        <p className={styles.queuePanelEmpty}>Nessun altro brano in coda.</p>
      ) : (
        <ul className={styles.queuePanelList}>
          {upcomingSongIndexes.map((songIndex) => {
            const upcomingSong = queue[songIndex]

            return (
              <li key={songIndex} className={styles.queuePanelRow}>
                <button type="button" className={styles.queuePanelItem} onClick={() => onSelectSong(songIndex)}>
                  <CoverImage className={styles.queuePanelCover} src={upcomingSong.album.cover_medium} alt="" loading="lazy" />
                  <span className={styles.queuePanelText}>
                    <span className={styles.queuePanelSongTitle}>
                      <ScrollingText scrollKey={upcomingSong.id}>{upcomingSong.title}</ScrollingText>
                    </span>
                    <span className={styles.queuePanelSongArtist}>
                      {upcomingSong.explicit_lyrics && <ExplicitBadge />}
                      {upcomingSong.artist.name}
                    </span>
                  </span>
                  <span className={styles.queuePanelDuration}>{formatTrackTime(upcomingSong.duration)}</span>
                </button>
                <button
                  type="button"
                  className={styles.queuePanelRemove}
                  aria-label={`Rimuovi ${upcomingSong.title} dalla coda`}
                  title="Rimuovi dalla coda"
                  onClick={() => onRemoveSong(songIndex)}
                >
                  <LuX aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </aside>
  )
}

export default QueuePanel
