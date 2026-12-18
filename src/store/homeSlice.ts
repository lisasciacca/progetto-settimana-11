import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { searchSongsByQuery } from '../api/deezerApi'
import type { Song } from '../types/music'

export interface HomeGenre {
  genreId: string
  title: string
  searchQuery: string
}

export const homeGenres: HomeGenre[] = [
  { genreId: 'metalcore', title: 'Metalcore', searchQuery: 'metalcore' },
  { genreId: 'kpop', title: 'K-pop', searchQuery: 'kpop' },
  { genreId: 'indie-italiano', title: 'Indie italiano', searchQuery: 'indie italiano' },
]

const songsPerGenre = 8

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

export interface GenreSongsState {
  songs: Song[]
  status: RequestStatus
  errorMessage: string | null
}

interface HomeState {
  songsByGenre: Record<string, GenreSongsState>
}

const initialSongsByGenre: Record<string, GenreSongsState> = {}
for (const genre of homeGenres) {
  initialSongsByGenre[genre.genreId] = { songs: [], status: 'idle', errorMessage: null }
}

const initialState: HomeState = { songsByGenre: initialSongsByGenre }

export const fetchGenreSongs = createAsyncThunk(
  'home/fetchGenreSongs',
  async (genre: HomeGenre) => {
    const songs = await searchSongsByQuery(genre.searchQuery)
    return { genreId: genre.genreId, songs: songs.slice(0, songsPerGenre) }
  },
)

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenreSongs.pending, (state, action) => {
        const genreState = state.songsByGenre[action.meta.arg.genreId]
        genreState.status = 'loading'
        genreState.errorMessage = null
      })
      .addCase(fetchGenreSongs.fulfilled, (state, action) => {
        const genreState = state.songsByGenre[action.payload.genreId]
        genreState.status = 'succeeded'
        genreState.songs = action.payload.songs
      })
      .addCase(fetchGenreSongs.rejected, (state, action) => {
        const genreState = state.songsByGenre[action.meta.arg.genreId]
        genreState.status = 'failed'
        genreState.errorMessage = action.error.message ?? 'Something went wrong'
      })
  },
})

export default homeSlice.reducer
