import { createSlice } from '@reduxjs/toolkit'
import type { Song } from '../types/music'
import { playQueue, updateSongPreview } from './playerSlice'

const maxRecentSongs = 10

interface RecentState {
  recentSongs: Song[]
}

const initialState: RecentState = {
  recentSongs: [],
}

const recentSlice = createSlice({
  name: 'recent',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(playQueue, (state, action) => {
      const playedSong = action.payload.songs[action.payload.startIndex]
      const otherRecentSongs = state.recentSongs.filter(
        (recentSong) => recentSong.id !== playedSong.id,
      )

      state.recentSongs = [playedSong, ...otherRecentSongs].slice(0, maxRecentSongs)
    })
    builder.addCase(updateSongPreview, (state, action) => {
      state.recentSongs.forEach((recentSong) => {
        if (recentSong.id === action.payload.songId) {
          recentSong.preview = action.payload.preview
        }
      })
    })
  },
})

export default recentSlice.reducer
