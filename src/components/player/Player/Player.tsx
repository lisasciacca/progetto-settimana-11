import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Form } from 'react-bootstrap'
import { LuChevronDown, LuChevronUp, LuListMusic, LuPause, LuPlay, LuRepeat1, LuShuffle, LuSkipBack, LuSkipForward, LuVolume2, LuVolumeX } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import ExplicitBadge from '../../common/ExplicitBadge'
import QueuePanel from '../QueuePanel'
import { useMediaSession } from '../../../hooks/useMediaSession'
import { usePlayerShortcuts } from '../../../hooks/usePlayerShortcuts'
import { fetchFreshPreviewUrl } from '../../../api/deezerRequests'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import {
  pausePlayback,
  playNextSong,
  playPreviousSong,
  clearUpcomingSongs,
  closeQueuePanel,
  defaultVolume,
  playQueue,
  removeSongFromQueue,
  selectCurrentSong,
  selectUpcomingSongsCount,
  setVolume,
  toggleMute,
  togglePlayback,
  toggleRepeat,
  toggleQueuePanel,
  toggleShuffle,
  updateSongPreview,
} from '../../../store/playerSlice'
import { showToast } from '../../../store/toastSlice'
import { formatTrackTime } from '../../../utils/formatDuration'
import { loadIsPlayerHidden, saveIsPlayerHidden } from '../../../utils/playerVisibilityPreference'
import CoverImage from '../../common/CoverImage'
import ScrollingText from '../../common/ScrollingText'
import cardStyles from '../../../styles/Card.module.css'
import styles from './Player.module.css'

const secondsBeforeRestartingSong = 3

function Player() {
  const dispatch = useAppDispatch()
  const audioRef = useRef<HTMLAudioElement>(null)
  const refreshedPreviewSongIdRef = useRef<number | null>(null)
  const currentSong = useAppSelector(selectCurrentSong)
  const upcomingSongsCount = useAppSelector(selectUpcomingSongsCount)
  const { queue, currentSongIndex, isPlaying, isRepeatEnabled, isShuffleEnabled, isQueueOpen, playedSongIndexes, volume, isMuted } = useAppSelector(
    (state) => state.player,
  )
  const [currentTime, setCurrentTime] = useState(0)
  const [songDuration, setSongDuration] = useState(0)
  const [isPlayerHidden, setIsPlayerHidden] = useState(loadIsPlayerHidden)
  const currentSongId = currentSong?.id
  const currentSongPreview = currentSong?.preview

  useEffect(() => {
    const audioElement = audioRef.current
    if (audioElement === null) {
      return
    }

    if (isPlaying) {
      audioElement.play().catch((playError: DOMException) => {
        // An expired preview link is handled by handleAudioError, which gets a new link and plays again.
        // The new link also interrupts this attempt (AbortError), which must not pause the player
        if (playError.name !== 'NotSupportedError' && playError.name !== 'AbortError') {
          dispatch(pausePlayback())
        }
      })
    } else {
      audioElement.pause()
    }
  }, [currentSongId, currentSongPreview, isPlaying, dispatch])

  const changePlayerHidden = (shouldHide: boolean) => {
    setIsPlayerHidden(shouldHide)
    saveIsPlayerHidden(shouldHide)
  }

  // The queue opens inside the player, so opening it from the menus shows the player again
  useEffect(() => {
    if (isQueueOpen) {
      setIsPlayerHidden(false)
      saveIsPlayerHidden(false)
    }
  }, [isQueueOpen])

  useEffect(() => {
    if (audioRef.current !== null) {
      audioRef.current.volume = volume
      audioRef.current.muted = isMuted
    }
  }, [currentSongId, volume, isMuted])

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

  const handlePreviousClick = () => {
    const audioElement = audioRef.current
    if (audioElement !== null && (currentSongIndex === 0 || audioElement.currentTime > secondsBeforeRestartingSong)) {
      audioElement.currentTime = 0
      return
    }

    dispatch(playPreviousSong())
  }

  // Called only when the person asks for the next song: when a song ends on its own there is no notice
  const handleNextClick = () => {
    if (upcomingSongsCount === 0) {
      dispatch(showToast('Non ci sono altri brani in coda'))
      return
    }

    dispatch(playNextSong())
  }

  useMediaSession({
    currentSong,
    isPlaying,
    audioRef,
    onPlay: () => {
      if (!isPlaying) {
        dispatch(togglePlayback())
      }
    },
    onPause: () => dispatch(pausePlayback()),
    onPreviousSong: handlePreviousClick,
    onNextSong: handleNextClick,
  })

  usePlayerShortcuts({
    isActive: currentSong !== null && currentSong !== undefined,
    audioRef,
    onPreviousSong: handlePreviousClick,
    onNextSong: handleNextClick,
  })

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

  // With the volume at zero nothing is heard, so the button shows the muted icon and brings the sound back
  const isSilent = isMuted || volume === 0

  const handleMuteClick = () => {
    dispatch(volume === 0 ? setVolume(defaultVolume) : toggleMute())
  }

  const allSongIndexes = queue.map((_song, songIndex) => songIndex)
  const upcomingSongIndexes = isShuffleEnabled
    ? allSongIndexes.filter((songIndex) => !playedSongIndexes.includes(songIndex))
    : allSongIndexes.slice((currentSongIndex ?? -1) + 1)

  const queueToggleButton = (
    <button
      type="button"
      className={isQueueOpen ? `${styles.playerButton} ${styles.playerButtonActive}` : styles.playerButton}
      aria-label="Coda di riproduzione"
      aria-expanded={isQueueOpen}
      aria-controls="queue-panel"
      onClick={() => dispatch(toggleQueuePanel())}
    >
      <LuListMusic aria-hidden="true" />
    </button>
  )

  const handleProgressChange = (newTime: number) => {
    if (audioRef.current !== null) {
      audioRef.current.currentTime = newTime
    }
    setCurrentTime(newTime)
  }

  return (
    <>
    {isPlayerHidden && (
      <button
        type="button"
        className={isPlaying ? `${styles.playerShowButton} ${styles.playerShowButtonPlaying}` : styles.playerShowButton}
        aria-label="Mostra il player"
        title="Mostra il player"
        onClick={() => changePlayerHidden(false)}
      >
        <CoverImage
          className={styles.playerShowButtonCover}
          src={currentSong.album.cover_medium}
          alt=""
        />
        <span className={styles.playerShowButtonBadge} aria-hidden="true">
          <LuChevronUp />
        </span>
      </button>
    )}
    <footer className={isPlayerHidden ? `${styles.player} ${styles.playerHidden}` : styles.player}>
      <button
        type="button"
        className={styles.playerHideButton}
        aria-label="Nascondi il player"
        title="Nascondi il player"
        onClick={() => changePlayerHidden(true)}
      >
        <LuChevronDown aria-hidden="true" />
      </button>
      <audio
        ref={audioRef}
        src={currentSong.preview}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setSongDuration(event.currentTarget.duration)}
        onPlay={() => {
          // Keeps the buttons right when the audio is started from outside the player
          if (!isPlaying) {
            dispatch(togglePlayback())
          }
        }}
        onPause={(event) => {
          if (isPlaying && !event.currentTarget.ended) {
            dispatch(pausePlayback())
          }
        }}
        onEnded={handleSongEnded}
        onError={handleAudioError}
        onCanPlay={() => {
          refreshedPreviewSongIdRef.current = null
        }}
      />

      <div className={styles.playerProgress}>
        <div className={styles.playerProgressTrack} aria-hidden="true">
          <div className={styles.playerProgressFill} style={{ width: `${songProgressPercent}%` }} />
        </div>
        <Form.Range
          className={styles.playerProgressInput}
          aria-label="Avanzamento del brano"
          min={0}
          max={songDuration}
          step={0.01}
          value={currentTime}
          onChange={(event) => handleProgressChange(Number(event.target.value))}
        />
      </div>

      <div className={styles.playerSong}>
        <CoverImage
          className={styles.playerCover}
          src={currentSong.album.cover_medium}
          alt={`Copertina dell'album ${currentSong.album.title}`}
        />
        <div className={styles.playerSongText}>
          <p className={styles.playerSongTitle}>
            <ScrollingText scrollKey={currentSong.id}>
              <Link to={`/album/${currentSong.album.id}`} className={cardStyles.songCardArtistLink}>
                {currentSong.title}
              </Link>
            </ScrollingText>
          </p>
          <p className={styles.playerSongArtist}>
            {currentSong.explicit_lyrics && <ExplicitBadge />}
            <Link to={`/artista/${currentSong.artist.id}`} className={cardStyles.songCardArtistLink}>
              {currentSong.artist.name}
            </Link>
            <span className={styles.playerSongTime}>
              {' · '}
              {formatTrackTime(currentTime)} / {formatTrackTime(songDuration)}
            </span>
          </p>
        </div>
      </div>

      <div className={styles.playerControls}>
        <div className={styles.playerButtons}>
          <button
            type="button"
            className={isShuffleEnabled ? `${styles.playerButton} ${styles.playerButtonActive}` : styles.playerButton}
            aria-label="Riproduzione casuale"
            aria-pressed={isShuffleEnabled}
            onClick={() => dispatch(toggleShuffle())}
          >
            <LuShuffle aria-hidden="true" />
          </button>
          <button type="button" className={styles.playerButton} aria-label="Brano precedente" onClick={handlePreviousClick}>
            <LuSkipBack aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.playerButton} ${styles.playerButtonMain}`}
            aria-label={isPlaying ? 'Pausa' : 'Riproduci'}
            onClick={() => dispatch(togglePlayback())}
          >
            {isPlaying ? (
              <LuPause aria-hidden="true" fill="currentColor" />
            ) : (
              <LuPlay aria-hidden="true" fill="currentColor" />
            )}
          </button>
          <button type="button" className={styles.playerButton} aria-label="Brano successivo" onClick={handleNextClick}>
            <LuSkipForward aria-hidden="true" />
          </button>
          <button
            type="button"
            className={isRepeatEnabled ? `${styles.playerButton} ${styles.playerButtonActive}` : styles.playerButton}
            aria-label="Ripeti brano"
            aria-pressed={isRepeatEnabled}
            onClick={() => dispatch(toggleRepeat())}
          >
            <LuRepeat1 aria-hidden="true" />
          </button>
        </div>
      </div>

      {isQueueOpen && currentSongIndex !== null && (
        <QueuePanel
          queue={queue}
          currentSongIndex={currentSongIndex}
          upcomingSongIndexes={upcomingSongIndexes}
          onSelectSong={(songIndex) => dispatch(playQueue({ songs: queue, startIndex: songIndex }))}
          onRemoveSong={(songIndex) => {
            dispatch(removeSongFromQueue(songIndex))
            dispatch(showToast('Rimosso dalla coda'))
          }}
          onClearQueue={() => {
            dispatch(clearUpcomingSongs())
            dispatch(showToast('Coda svuotata'))
          }}
          onClose={() => dispatch(closeQueuePanel())}
        />
      )}

      <div className={styles.playerVolume}>
        {queueToggleButton}
        <button
          type="button"
          className={styles.playerButton}
          aria-label={isSilent ? 'Riattiva audio' : 'Disattiva audio'}
          onClick={handleMuteClick}
        >
          {isSilent ? <LuVolumeX aria-hidden="true" /> : <LuVolume2 aria-hidden="true" />}
        </button>
        <Form.Range
          aria-label="Volume"
          min={0}
          max={1}
          step={0.01}
          value={isMuted ? 0 : volume}
          style={{ '--range-progress': `${isMuted ? 0 : volume * 100}%` } as CSSProperties}
          onChange={(event) => dispatch(setVolume(Number(event.target.value)))}
        />
      </div>
    </footer>
    </>
  )
}

export default Player

