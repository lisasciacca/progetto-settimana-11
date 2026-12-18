import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import type { Song } from '../types/music'

const secondsToSkip = 10

interface MediaSessionOptions {
  currentSong: Song | null | undefined
  isPlaying: boolean
  audioRef: RefObject<HTMLAudioElement | null>
  onPlay: () => void
  onPause: () => void
  onPreviousSong: () => void
  onNextSong: () => void
}

// Lets the media keys of the keyboard and headphones control the player, and shows the song in the system media controls
export function useMediaSession({
  currentSong,
  isPlaying,
  audioRef,
  onPlay,
  onPause,
  onPreviousSong,
  onNextSong,
}: MediaSessionOptions) {
  // The handlers change at every render: the ref lets the registered actions always call the latest ones
  const latestActionsRef = useRef({ onPlay, onPause, onPreviousSong, onNextSong })

  useEffect(() => {
    latestActionsRef.current = { onPlay, onPause, onPreviousSong, onNextSong }
  })

  useEffect(() => {
    if (!('mediaSession' in navigator) || currentSong === null || currentSong === undefined) {
      return
    }

    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentSong.title,
      artist: currentSong.artist.name,
      album: currentSong.album.title,
      artwork: [{ src: currentSong.album.cover_medium }],
    })
  }, [currentSong])

  useEffect(() => {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused'
    }
  }, [isPlaying])

  const hasCurrentSong = currentSong !== null && currentSong !== undefined

  useEffect(() => {
    if (!('mediaSession' in navigator) || !hasCurrentSong) {
      return
    }

    const skipBySeconds = (seconds: number) => {
      const audioElement = audioRef.current
      if (audioElement !== null) {
        audioElement.currentTime = Math.min(Math.max(audioElement.currentTime + seconds, 0), audioElement.duration || 0)
      }
    }

    navigator.mediaSession.setActionHandler('play', () => latestActionsRef.current.onPlay())
    navigator.mediaSession.setActionHandler('pause', () => latestActionsRef.current.onPause())
    navigator.mediaSession.setActionHandler('previoustrack', () => latestActionsRef.current.onPreviousSong())
    navigator.mediaSession.setActionHandler('nexttrack', () => latestActionsRef.current.onNextSong())
    navigator.mediaSession.setActionHandler('seekbackward', (details) => skipBySeconds(-(details.seekOffset ?? secondsToSkip)))
    navigator.mediaSession.setActionHandler('seekforward', (details) => skipBySeconds(details.seekOffset ?? secondsToSkip))
    navigator.mediaSession.setActionHandler('seekto', (details) => {
      if (audioRef.current !== null && details.seekTime !== undefined) {
        audioRef.current.currentTime = details.seekTime
      }
    })

    return () => {
      const mediaActions: MediaSessionAction[] = ['play', 'pause', 'previoustrack', 'nexttrack', 'seekbackward', 'seekforward', 'seekto']
      mediaActions.forEach((mediaAction) => navigator.mediaSession.setActionHandler(mediaAction, null))
    }
  }, [hasCurrentSong, audioRef])
}
