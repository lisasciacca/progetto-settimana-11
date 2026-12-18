import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './index'

const maxSearchHistoryLength = 8

interface SearchHistoryState {
  searchTerms: string[]
}

const initialState: SearchHistoryState = {
  searchTerms: [],
}

const searchHistorySlice = createSlice({
  name: 'searchHistory',
  initialState,
  reducers: {
    // The most recent search goes first and a repeated search is moved to the front instead of being duplicated
    addSearchTerm: (state, action: PayloadAction<string>) => {
      const newSearchTerm = action.payload.trim()
      if (newSearchTerm === '') {
        return
      }

      const otherSearchTerms = state.searchTerms.filter(
        (searchTerm) => searchTerm.toLowerCase() !== newSearchTerm.toLowerCase(),
      )
      state.searchTerms = [newSearchTerm, ...otherSearchTerms].slice(0, maxSearchHistoryLength)
    },
    removeSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerms = state.searchTerms.filter((searchTerm) => searchTerm !== action.payload)
    },
    clearSearchHistory: (state) => {
      state.searchTerms = []
    },
  },
})

export const { addSearchTerm, removeSearchTerm, clearSearchHistory } = searchHistorySlice.actions

export const selectSearchTerms = (state: RootState) => state.searchHistory.searchTerms

export default searchHistorySlice.reducer
