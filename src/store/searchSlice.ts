import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { searchSongsByQuery } from '../api/deezerRequests'
import type { Song } from '../types/music'
import type { RequestStatus } from './homeSlice'

interface SearchState {
  searchQuery: string
  songs: Song[]
  status: RequestStatus
  errorMessage: string | null
}

const initialState: SearchState = {
  searchQuery: '',
  songs: [],
  status: 'idle',
  errorMessage: null,
}

export const searchSongs = createAsyncThunk(
  'search/searchSongs',
  async (searchQuery: string, thunkApi) => {
    const songs = await searchSongsByQuery(searchQuery, thunkApi.signal)
    return songs
  },
)

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state, action) => {
        state.searchQuery = action.meta.arg
        state.songs = []
        state.status = 'loading'
        state.errorMessage = null
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.songs = action.payload
      })
      .addCase(searchSongs.rejected, (state, action) => {
        if (action.meta.aborted) {
          return
        }
        state.status = 'failed'
        state.errorMessage = action.error.message ?? 'Something went wrong'
      })
  },
})

export default searchSlice.reducer
