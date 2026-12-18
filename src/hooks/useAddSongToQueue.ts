import { useEffect, useRef, useState } from 'react'
import { useAppDispatch } from '../store/hooks'
import { addSongToQueue } from '../store/playerSlice'
import { showToast } from '../store/toastSlice'
import type { Song } from '../types/music'

const addedMessageMilliseconds = 1500

// Adds a song to the queue and tells for a moment that it was added, so the button can show a check
export function useAddSongToQueue(song: Song) {
  const dispatch = useAppDispatch()
  const [isJustAddedToQueue, setIsJustAddedToQueue] = useState(false)
  const addedMessageTimeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(addedMessageTimeoutRef.current), [])

  const handleAddToQueueClick = () => {
    dispatch(addSongToQueue(song))
    dispatch(showToast('Aggiunto alla coda'))
    setIsJustAddedToQueue(true)
    window.clearTimeout(addedMessageTimeoutRef.current)
    addedMessageTimeoutRef.current = window.setTimeout(() => setIsJustAddedToQueue(false), addedMessageMilliseconds)
  }

  return { isJustAddedToQueue, handleAddToQueueClick }
}
