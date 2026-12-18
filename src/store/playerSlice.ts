import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Song } from '../types/music'
import type { RootState } from './index'

interface PlayerState {
  queue: Song[]
  currentSongIndex: number | null
  isPlaying: boolean
  isRepeatEnabled: boolean
  volume: number
}

const initialState: PlayerState = {
  queue: [],
  currentSongIndex: null,
  isPlaying: false,
  isRepeatEnabled: false,
  volume: 0.25,
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playQueue: (state, action: PayloadAction<{ songs: Song[]; startIndex: number }>) => {
      state.queue = action.payload.songs
      state.currentSongIndex = action.payload.startIndex
      state.isPlaying = true
    },
    togglePlayback: (state) => {
      if (state.currentSongIndex !== null) {
        state.isPlaying = !state.isPlaying
      }
    },
    pausePlayback: (state) => {
      state.isPlaying = false
    },
    playPreviousSong: (state) => {
      if (state.currentSongIndex === null) {
        return
      }

      if (state.currentSongIndex > 0) {
        state.currentSongIndex -= 1
      }
      state.isPlaying = true
    },
    playNextSong: (state) => {
      if (state.currentSongIndex === null) {
        return
      }

      const lastSongIndex = state.queue.length - 1

      if (state.currentSongIndex < lastSongIndex) {
        state.currentSongIndex += 1
        state.isPlaying = true
      } else if (state.isRepeatEnabled) {
        state.currentSongIndex = 0
        state.isPlaying = true
      } else {
        state.isPlaying = false
      }
    },
    toggleRepeat: (state) => {
      state.isRepeatEnabled = !state.isRepeatEnabled
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload
    },
  },
})

export const {
  playQueue,
  togglePlayback,
  pausePlayback,
  playPreviousSong,
  playNextSong,
  toggleRepeat,
  setVolume,
} = playerSlice.actions

export const selectCurrentSong = (state: RootState) =>
  state.player.currentSongIndex === null ? null : state.player.queue[state.player.currentSongIndex]

export default playerSlice.reducer
