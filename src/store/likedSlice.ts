import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Song } from '../types/music'
import type { RootState } from './index'
import { updateSongPreview } from './playerSlice'

interface LikedState {
  likedSongs: Song[]
}

const initialState: LikedState = {
  likedSongs: [],
}

const likedSlice = createSlice({
  name: 'liked',
  initialState,
  reducers: {
    toggleLikedSong: (state, action: PayloadAction<Song>) => {
      const likedSongIndex = state.likedSongs.findIndex(
        (likedSong) => likedSong.id === action.payload.id,
      )

      if (likedSongIndex === -1) {
        state.likedSongs.push(action.payload)
      } else {
        state.likedSongs.splice(likedSongIndex, 1)
      }
    },
    clearLikedSongs: (state) => {
      state.likedSongs = []
    },
  },
  extraReducers: (builder) => {
    builder.addCase(updateSongPreview, (state, action) => {
      state.likedSongs.forEach((likedSong) => {
        if (likedSong.id === action.payload.songId) {
          likedSong.preview = action.payload.preview
        }
      })
    })
  },
})

export const { toggleLikedSong, clearLikedSongs } = likedSlice.actions

export const selectLikedSongs = (state: RootState) => state.liked.likedSongs

export const selectLikedSongsCount = (state: RootState) => state.liked.likedSongs.length

export const selectLikedSongsTotalDuration = (state: RootState) =>
  state.liked.likedSongs.reduce((totalDuration, likedSong) => totalDuration + likedSong.duration, 0)

export const selectIsSongLiked = (state: RootState, songId: number) =>
  state.liked.likedSongs.some((likedSong) => likedSong.id === songId)

export default likedSlice.reducer
