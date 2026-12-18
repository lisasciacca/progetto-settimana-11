import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Form } from 'react-bootstrap'
import { LuListMusic, LuPause, LuPlay, LuRepeat1, LuShuffle, LuSkipBack, LuSkipForward, LuVolume2 } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import ExplicitBadge from './ExplicitBadge'
import QueuePanel from './QueuePanel'
import { fetchFreshPreviewUrl } from '../api/deezerApi'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  pausePlayback,
  playNextSong,
  playPreviousSong,
  clearUpcomingSongs,
  closeQueuePanel,
  playQueue,
  selectCurrentSong,
  setVolume,
  togglePlayback,
  toggleRepeat,
  toggleQueuePanel,
  toggleShuffle,
  updateSongPreview,
} from '../store/playerSlice'
import { formatTrackTime } from '../utils/formatDuration'
import CoverImage from './CoverImage'

const secondsBeforeRestartingSong = 3

function Player() {
  const dispatch = useAppDispatch()
  const audioRef = useRef<HTMLAudioElement>(null)
  const refreshedPreviewSongIdRef = useRef<number | null>(null)
  const currentSong = useAppSelector(selectCurrentSong)
  const { queue, currentSongIndex, isPlaying, isRepeatEnabled, isShuffleEnabled, isQueueOpen, playedSongIndexes, volume } = useAppSelector(
    (state) => state.player,
  )
  const [currentTime, setCurrentTime] = useState(0)
  const [songDuration, setSongDuration] = useState(0)
  const currentSongId = currentSong?.id
  const currentSongPreview = currentSong?.preview

  useEffect(() => {
    const audioElement = audioRef.current
    if (audioElement === null) {
      return
    }

    if (isPlaying) {
      audioElement.play().catch((playError: DOMException) => {
        // An expired preview link is handled by handleAudioError, which gets a new link and plays again
        if (playError.name !== 'NotSupportedError') {
          dispatch(pausePlayback())
        }
      })
    } else {
      audioElement.pause()
    }
  }, [currentSongId, currentSongPreview, isPlaying, dispatch])

  useEffect(() => {
    if (audioRef.current !== null) {
      audioRef.current.volume = volume
    }
  }, [currentSongId, volume])

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    let animationFrameId = 0

    const updateCurrentTime = () => {
      if (audioRef.current !== null) {
        setCurrentTime(audioRef.current.currentTime)
      }
      animationFrameId = requestAnimationFrame(updateCurrentTime)
    }

    animationFrameId = requestAnimationFrame(updateCurrentTime)

    return () => cancelAnimationFrame(animationFrameId)
  }, [currentSongId, isPlaying])

  if (currentSong === null || currentSong === undefined) {
    return null
  }

  const songProgressPercent = songDuration > 0 ? (currentTime / songDuration) * 100 : 0

  const handleSongEnded = () => {
    const audioElement = audioRef.current
    if (audioElement !== null && isRepeatEnabled) {
      audioElement.currentTime = 0
      audioElement.play()
      return
    }

    dispatch(playNextSong())
  }

  const handleAudioError = () => {
    // Second failure for the same song after a new link: stop instead of trying again
    if (refreshedPreviewSongIdRef.current === currentSong.id) {
      dispatch(pausePlayback())
      return
    }

    refreshedPreviewSongIdRef.current = currentSong.id
    fetchFreshPreviewUrl(currentSong.id)
      .then((freshPreview) => dispatch(updateSongPreview({ songId: currentSong.id, preview: freshPreview })))
      .catch(() => dispatch(pausePlayback()))
  }

  const allSongIndexes = queue.map((_song, songIndex) => songIndex)
  const upcomingSongIndexes = isShuffleEnabled
    ? allSongIndexes.filter((songIndex) => !playedSongIndexes.includes(songIndex))
    : allSongIndexes.slice((currentSongIndex ?? -1) + 1)

  const queueToggleButton = (extraClassName: string) => (
    <button
      type="button"
      className={`player-button ${extraClassName}${isQueueOpen ? ' player-button-active' : ''}`}
      aria-label="Coda di riproduzione"
      aria-expanded={isQueueOpen}
      aria-controls="queue-panel"
      onClick={() => dispatch(toggleQueuePanel())}
    >
      <LuListMusic aria-hidden="true" />
    </button>
  )

  const handlePreviousClick = () => {
    const audioElement = audioRef.current
    if (audioElement !== null && (currentSongIndex === 0 || audioElement.currentTime > secondsBeforeRestartingSong)) {
      audioElement.currentTime = 0
      return
    }

    dispatch(playPreviousSong())
  }

  const handleProgressChange = (newTime: number) => {
    if (audioRef.current !== null) {
      audioRef.current.currentTime = newTime
    }
    setCurrentTime(newTime)
  }

  return (
    <footer className="player">
      <audio
        ref={audioRef}
        src={currentSong.preview}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setSongDuration(event.currentTarget.duration)}
        onEnded={handleSongEnded}
        onError={handleAudioError}
        onCanPlay={() => {
          refreshedPreviewSongIdRef.current = null
        }}
      />

      <div className="player-progress">
        <div className="player-progress-track" aria-hidden="true">
          <div className="player-progress-fill" style={{ width: `${songProgressPercent}%` }} />
        </div>
        <Form.Range
          className="player-progress-input"
          aria-label="Avanzamento del brano"
          min={0}
          max={songDuration}
          step={0.01}
          value={currentTime}
          onChange={(event) => handleProgressChange(Number(event.target.value))}
        />
      </div>

      <div className="player-song">
        <CoverImage
          className="player-cover"
          src={currentSong.album.cover_medium}
          alt={`Copertina dell'album ${currentSong.album.title}`}
        />
        <div className="player-song-text">
          <p className="player-song-title">
            <Link to={`/album/${currentSong.album.id}`} className="song-card-artist-link">
              {currentSong.title}
            </Link>
          </p>
          <p className="player-song-artist">
            {currentSong.explicit_lyrics && <ExplicitBadge />}
            <Link to={`/artista/${currentSong.artist.id}`} className="song-card-artist-link">
              {currentSong.artist.name}
            </Link>
            <span className="player-song-time">
              {' · '}
              {formatTrackTime(currentTime)} / {formatTrackTime(songDuration)}
            </span>
          </p>
        </div>
      </div>

      <div className="player-controls">
        <div className="player-buttons">
          <button
            type="button"
            className={isShuffleEnabled ? 'player-button player-button-active' : 'player-button'}
            aria-label="Riproduzione casuale"
            aria-pressed={isShuffleEnabled}
            onClick={() => dispatch(toggleShuffle())}
          >
            <LuShuffle aria-hidden="true" />
          </button>
          <button type="button" className="player-button" aria-label="Brano precedente" onClick={handlePreviousClick}>
            <LuSkipBack aria-hidden="true" />
          </button>
          <button
            type="button"
            className="player-button player-button-main"
            aria-label={isPlaying ? 'Pausa' : 'Riproduci'}
            onClick={() => dispatch(togglePlayback())}
          >
            {isPlaying ? (
              <LuPause aria-hidden="true" fill="currentColor" />
            ) : (
              <LuPlay aria-hidden="true" fill="currentColor" />
            )}
          </button>
          <button type="button" className="player-button" aria-label="Brano successivo" onClick={() => dispatch(playNextSong())}>
            <LuSkipForward aria-hidden="true" />
          </button>
          <button
            type="button"
            className={isRepeatEnabled ? 'player-button player-button-active' : 'player-button'}
            aria-label="Ripeti brano"
            aria-pressed={isRepeatEnabled}
            onClick={() => dispatch(toggleRepeat())}
          >
            <LuRepeat1 aria-hidden="true" />
          </button>
          {queueToggleButton('player-queue-button-mobile')}
        </div>
      </div>

      {isQueueOpen && currentSongIndex !== null && (
        <QueuePanel
          queue={queue}
          currentSongIndex={currentSongIndex}
          upcomingSongIndexes={upcomingSongIndexes}
          onSelectSong={(songIndex) => dispatch(playQueue({ songs: queue, startIndex: songIndex }))}
          onClearQueue={() => dispatch(clearUpcomingSongs())}
          onClose={() => dispatch(closeQueuePanel())}
        />
      )}

      <div className="player-volume">
        {queueToggleButton('player-queue-button')}
        <LuVolume2 aria-hidden="true" />
        <Form.Range
          aria-label="Volume"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          style={{ '--range-progress': `${volume * 100}%` } as CSSProperties}
          onChange={(event) => dispatch(setVolume(Number(event.target.value)))}
        />
      </div>
    </footer>
  )
}

export default Player

