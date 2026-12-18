import { useEffect } from 'react'
import { LuTrash2, LuX } from 'react-icons/lu'
import type { Song } from '../types/music'
import { formatTrackTime } from '../utils/formatDuration'
import CoverImage from './CoverImage'
import ExplicitBadge from './ExplicitBadge'

interface QueuePanelProps {
  queue: Song[]
  currentSongIndex: number
  upcomingSongIndexes: number[]
  onSelectSong: (songIndex: number) => void
  onClearQueue: () => void
  onClose: () => void
}

function QueuePanel({ queue, currentSongIndex, upcomingSongIndexes, onSelectSong, onClearQueue, onClose }: QueuePanelProps) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const currentSong = queue[currentSongIndex]

  return (
    <aside className="queue-panel" id="queue-panel" aria-label="Coda di riproduzione">
      <div className="queue-panel-header">
        <h2 className="queue-panel-title">Coda</h2>
        <button type="button" className="queue-panel-close" aria-label="Chiudi la coda" onClick={onClose}>
          <LuX aria-hidden="true" />
        </button>
      </div>

      <h3 className="queue-panel-label">In riproduzione</h3>
      <ul className="queue-panel-list">
        <li>
          <button
            type="button"
            className="queue-panel-item queue-panel-item-current"
            onClick={() => onSelectSong(currentSongIndex)}
          >
            <CoverImage className="queue-panel-cover" src={currentSong.album.cover_medium} alt="" />
            <span className="queue-panel-text">
              <span className="queue-panel-song-title">{currentSong.title}</span>
              <span className="queue-panel-song-artist">
                {currentSong.explicit_lyrics && <ExplicitBadge />}
                {currentSong.artist.name}
              </span>
            </span>
            <span className="queue-panel-duration">{formatTrackTime(currentSong.duration)}</span>
          </button>
        </li>
      </ul>

      <div className="queue-panel-upcoming-header">
        <h3 className="queue-panel-label">Prossimi</h3>
        {upcomingSongIndexes.length > 0 && (
          <button type="button" className="queue-panel-clear" onClick={onClearQueue}>
            <LuTrash2 aria-hidden="true" />
            Svuota coda
          </button>
        )}
      </div>
      {upcomingSongIndexes.length === 0 ? (
        <p className="queue-panel-empty">Nessun altro brano in coda.</p>
      ) : (
        <ul className="queue-panel-list">
          {upcomingSongIndexes.map((songIndex) => {
            const upcomingSong = queue[songIndex]

            return (
              <li key={songIndex}>
                <button type="button" className="queue-panel-item" onClick={() => onSelectSong(songIndex)}>
                  <CoverImage className="queue-panel-cover" src={upcomingSong.album.cover_medium} alt="" loading="lazy" />
                  <span className="queue-panel-text">
                    <span className="queue-panel-song-title">{upcomingSong.title}</span>
                    <span className="queue-panel-song-artist">
                      {upcomingSong.explicit_lyrics && <ExplicitBadge />}
                      {upcomingSong.artist.name}
                    </span>
                  </span>
                  <span className="queue-panel-duration">{formatTrackTime(upcomingSong.duration)}</span>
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
