import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  defaultVolume,
  setVolume,
  toggleMute,
  toggleQueuePanel,
  togglePlayback,
  toggleRepeat,
  toggleShuffle,
} from '../store/playerSlice'

const secondsToSeek = 5
const volumeStep = 0.05

interface PlayerShortcutsOptions {
  isActive: boolean
  audioRef: RefObject<HTMLAudioElement | null>
  onPreviousSong: () => void
  onNextSong: () => void
}

// The shortcuts must not steal the keys that the focused element already uses
function isKeyUsedByFocusedElement(target: EventTarget | null, event: KeyboardEvent): boolean {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  if (target.closest('textarea, select, [contenteditable="true"], [role="listbox"]') !== null) {
    return true
  }

  if (target instanceof HTMLInputElement) {
    // A slider only needs the arrow keys: the letter and Space shortcuts can still work
    return target.type !== 'range' || event.key.startsWith('Arrow')
  }

  // A button or a link is activated with Space: the other keys can still work
  return target.closest('button, a') !== null && event.code === 'Space'
}

export function usePlayerShortcuts({ isActive, audioRef, onPreviousSong, onNextSong }: PlayerShortcutsOptions) {
  const dispatch = useAppDispatch()
  const volume = useAppSelector((state) => state.player.volume)
  const latestStateRef = useRef({ volume, onPreviousSong, onNextSong })

  useEffect(() => {
    latestStateRef.current = { volume, onPreviousSong, onNextSong }
  })

  useEffect(() => {
    if (!isActive) {
      return
    }

    const seekBySeconds = (seconds: number) => {
      const audioElement = audioRef.current
      if (audioElement !== null) {
        audioElement.currentTime = Math.min(Math.max(audioElement.currentTime + seconds, 0), audioElement.duration || 0)
      }
    }

    const changeVolume = (newVolume: number) => {
      dispatch(setVolume(Math.min(Math.max(newVolume, 0), 1)))
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || isKeyUsedByFocusedElement(event.target, event)) {
        return
      }

      const { volume: currentVolume, onPreviousSong: playPreviousSong, onNextSong: playNextSong } = latestStateRef.current
      const pressedKey = event.key.toLowerCase()

      switch (event.code === 'Space' ? 'space' : pressedKey) {
        case 'space':
        case 'k':
          dispatch(togglePlayback())
          break
        case 'arrowright':
          if (event.shiftKey) {
            playNextSong()
          } else {
            seekBySeconds(secondsToSeek)
          }
          break
        case 'arrowleft':
          if (event.shiftKey) {
            playPreviousSong()
          } else {
            seekBySeconds(-secondsToSeek)
          }
          break
        case 'n':
          playNextSong()
          break
        case 'p':
          playPreviousSong()
          break
        case 'arrowup':
          changeVolume(currentVolume + volumeStep)
          break
        case 'arrowdown':
          changeVolume(currentVolume - volumeStep)
          break
        case 'm':
          dispatch(currentVolume === 0 ? setVolume(defaultVolume) : toggleMute())
          break
        case 's':
          dispatch(toggleShuffle())
          break
        case 'r':
          dispatch(toggleRepeat())
          break
        case 'q':
          dispatch(toggleQueuePanel())
          break
        default:
          return
      }

      event.preventDefault()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isActive, audioRef, dispatch])
}
