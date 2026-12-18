import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { AlbumWithArtist } from '../types/music'
import type { RootState } from './index'

interface SavedAlbumsState {
  savedAlbums: AlbumWithArtist[]
}

const initialState: SavedAlbumsState = {
  savedAlbums: [],
}

const savedAlbumsSlice = createSlice({
  name: 'savedAlbums',
  initialState,
  reducers: {
    toggleSavedAlbum: (state, action: PayloadAction<AlbumWithArtist>) => {
      const savedAlbumIndex = state.savedAlbums.findIndex(
        (savedAlbum) => savedAlbum.album.id === action.payload.album.id,
      )

      if (savedAlbumIndex === -1) {
        state.savedAlbums.push(action.payload)
      } else {
        state.savedAlbums.splice(savedAlbumIndex, 1)
      }
    },
    clearSavedAlbums: (state) => {
      state.savedAlbums = []
    },
  },
})

export const { toggleSavedAlbum, clearSavedAlbums } = savedAlbumsSlice.actions

export const selectSavedAlbums = (state: RootState) => state.savedAlbums.savedAlbums

export const selectSavedAlbumsCount = (state: RootState) => state.savedAlbums.savedAlbums.length

export const selectIsAlbumSaved = (state: RootState, albumId: number) =>
  state.savedAlbums.savedAlbums.some((savedAlbum) => savedAlbum.album.id === albumId)

export default savedAlbumsSlice.reducer
