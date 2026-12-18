import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsSongLiked, toggleLikedSong } from '../store/likedSlice'
import { showToast } from '../store/toastSlice'
import type { Song } from '../types/music'

// Adds or removes a song from the favorites and confirms it with a short message
export function useToggleLikedSong(song: Song) {
  const dispatch = useAppDispatch()
  const isLiked = useAppSelector((state) => selectIsSongLiked(state, song.id))

  const handleLikeClick = () => {
    dispatch(toggleLikedSong(song))
    dispatch(showToast(isLiked ? 'Rimosso dai preferiti' : 'Aggiunto ai preferiti'))
  }

  return { isLiked, handleLikeClick }
}
