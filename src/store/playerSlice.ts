import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Song } from '../types/music'
import type { RootState } from './index'

interface PlayerState {
  queue: Song[]
  currentSongIndex: number | null
  isPlaying: boolean
  isRepeatEnabled: boolean
  isShuffleEnabled: boolean
  isQueueOpen: boolean
  playedSongIndexes: number[]
  volume: number
  isMuted: boolean
}

export const defaultVolume = 0.25

const initialState: PlayerState = {
  queue: [],
  currentSongIndex: null,
  isPlaying: false,
  isRepeatEnabled: false,
  isShuffleEnabled: false,
  isQueueOpen: false,
  playedSongIndexes: [],
  volume: defaultVolume,
  isMuted: false,
}

function pickRandomItem(items: number[]): number {
  return items[Math.floor(Math.random() * items.length)]
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playQueue: (state, action: PayloadAction<{ songs: Song[]; startIndex: number }>) => {
      state.queue = action.payload.songs
      state.currentSongIndex = action.payload.startIndex
      state.playedSongIndexes = [action.payload.startIndex]
      state.isPlaying = true
    },
    addSongToQueue: (state, action: PayloadAction<Song>) => {
      if (state.currentSongIndex === null) {
        // Nothing is playing yet: the song becomes the queue and starts
        state.queue = [action.payload]
        state.currentSongIndex = 0
        state.playedSongIndexes = [0]
        state.isPlaying = true
        return
      }

      state.queue.push(action.payload)
    },
    removeSongFromQueue: (state, action: PayloadAction<number>) => {
      const removedIndex = action.payload
      // The song that is playing can't be removed, only the other ones
      if (state.currentSongIndex === null || removedIndex === state.currentSongIndex || !(removedIndex in state.queue)) {
        return
      }

      state.queue.splice(removedIndex, 1)
      // The songs after the removed one move up by one position, so the saved positions follow them
      if (removedIndex < state.currentSongIndex) {
        state.currentSongIndex -= 1
      }
      state.playedSongIndexes = state.playedSongIndexes
        .filter((playedIndex) => playedIndex !== removedIndex)
        .map((playedIndex) => (playedIndex > removedIndex ? playedIndex - 1 : playedIndex))
    },
    clearUpcomingSongs: (state) => {
      if (state.currentSongIndex === null) {
        return
      }

      const currentSongIndex = state.currentSongIndex
      const songIndexesToKeep = state.isShuffleEnabled
        ? new Set([...state.playedSongIndexes, currentSongIndex])
        : new Set(state.queue.map((_song, songIndex) => songIndex).filter((songIndex) => songIndex <= currentSongIndex))

      // Removing songs changes the position of the ones after them, so the saved positions are recalculated
      const newIndexByOldIndex = new Map<number, number>()
      const keptSongs: Song[] = []
      state.queue.forEach((queuedSong, oldIndex) => {
        if (songIndexesToKeep.has(oldIndex)) {
          newIndexByOldIndex.set(oldIndex, keptSongs.length)
          keptSongs.push(queuedSong)
        }
      })

      state.queue = keptSongs
      state.currentSongIndex = newIndexByOldIndex.get(currentSongIndex) ?? null
      state.playedSongIndexes = state.playedSongIndexes.flatMap((oldIndex) => {
        const newIndex = newIndexByOldIndex.get(oldIndex)
        return newIndex === undefined ? [] : [newIndex]
      })
    },
    toggleQueuePanel: (state) => {
      // The queue panel lives inside the player, which exists only while there is a song
      if (state.currentSongIndex !== null) {
        state.isQueueOpen = !state.isQueueOpen
      }
    },
    closeQueuePanel: (state) => {
      state.isQueueOpen = false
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

      if (state.isShuffleEnabled) {
        // Go back to the song played before this one, if there is one
        if (state.playedSongIndexes.length > 1) {
          state.playedSongIndexes.pop()
          state.currentSongIndex = state.playedSongIndexes[state.playedSongIndexes.length - 1]
        }
      } else if (state.currentSongIndex > 0) {
        state.currentSongIndex -= 1
      }
      state.isPlaying = true
    },
    playNextSong: (state) => {
      if (state.currentSongIndex === null) {
        return
      }

      if (state.isShuffleEnabled) {
        const allSongIndexes = state.queue.map((_song, songIndex) => songIndex)
        const notPlayedSongIndexes = allSongIndexes.filter(
          (songIndex) => !state.playedSongIndexes.includes(songIndex),
        )

        if (notPlayedSongIndexes.length > 0) {
          const nextSongIndex = pickRandomItem(notPlayedSongIndexes)
          state.currentSongIndex = nextSongIndex
          state.playedSongIndexes.push(nextSongIndex)
          state.isPlaying = true
        } else {
          state.isPlaying = false
        }
        return
      }

      const lastSongIndex = state.queue.length - 1

      if (state.currentSongIndex < lastSongIndex) {
        state.currentSongIndex += 1
        state.isPlaying = true
      } else {
        state.isPlaying = false
      }
    },
    toggleRepeat: (state) => {
      state.isRepeatEnabled = !state.isRepeatEnabled
    },
    toggleShuffle: (state) => {
      state.isShuffleEnabled = !state.isShuffleEnabled
      // A new random round starts from the song that is playing now
      state.playedSongIndexes = state.currentSongIndex === null ? [] : [state.currentSongIndex]
    },
    updateSongPreview: (state, action: PayloadAction<{ songId: number; preview: string }>) => {
      state.queue.forEach((queuedSong, queuedSongIndex) => {
        if (queuedSong.id === action.payload.songId) {
          state.queue[queuedSongIndex] = { ...queuedSong, preview: action.payload.preview }
        }
      })
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload
      // Moving the volume slider while muted turns the sound back on
      state.isMuted = false
    },
    toggleMute: (state) => {
      state.isMuted = !state.isMuted
    },
  },
})

export const {
  playQueue,
  addSongToQueue,
  removeSongFromQueue,
  clearUpcomingSongs,
  toggleQueuePanel,
  closeQueuePanel,
  togglePlayback,
  pausePlayback,
  playPreviousSong,
  playNextSong,
  toggleRepeat,
  toggleShuffle,
  updateSongPreview,
  setVolume,
  toggleMute,
} = playerSlice.actions

export const selectCurrentSong = (state: RootState) =>
  state.player.currentSongIndex === null ? null : state.player.queue[state.player.currentSongIndex]

export const selectUpcomingSongsCount = (state: RootState) => {
  const { queue, currentSongIndex, isShuffleEnabled, playedSongIndexes } = state.player

  if (currentSongIndex === null) {
    return 0
  }

  return isShuffleEnabled ? queue.length - playedSongIndexes.length : queue.length - currentSongIndex - 1
}

export default playerSlice.reducer
