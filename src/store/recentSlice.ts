import { createSlice } from '@reduxjs/toolkit'
import type { Song } from '../types/music'
import { playQueue } from './playerSlice'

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
  },
})

export default recentSlice.reducer
