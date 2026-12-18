import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { searchSongsByQuery } from '../api/deezerRequests'
import type { Song } from '../types/music'

export interface HomeGenre {
  genreId: string
  title: string
  searchQuery: string
}

export const homeGenres: HomeGenre[] = [
  { genreId: 'metalcore', title: 'Metalcore popolari', searchQuery: 'metalcore' },
  { genreId: 'kpop', title: 'K-pop popolari', searchQuery: 'kpop' },
  { genreId: 'jpop', title: 'J-pop popolari', searchQuery: 'jpop' },
]

// The search returns 25 songs: all of them are kept so the explicit filter can still leave a full row
export const songsPerGenre = 12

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
    const mostPopularSongs = songs.toSorted((firstSong, secondSong) => secondSong.rank - firstSong.rank)
    return { genreId: genre.genreId, songs: mostPopularSongs }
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
