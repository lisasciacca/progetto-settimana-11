import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { deezerApi } from './deezerApi'
import homeReducer from './homeSlice'
import likedReducer from './likedSlice'
import { loadState, saveState } from './localStorage'
import playerReducer from './playerSlice'
import recentReducer from './recentSlice'
import savedAlbumsReducer from './savedAlbumsSlice'
import searchHistoryReducer from './searchHistorySlice'
import searchReducer from './searchSlice'
import toastReducer from './toastSlice'

const rootReducer = combineReducers({
  home: homeReducer,
  search: searchReducer,
  liked: likedReducer,
  player: playerReducer,
  recent: recentReducer,
  savedAlbums: savedAlbumsReducer,
  searchHistory: searchHistoryReducer,
  toast: toastReducer,
  [deezerApi.reducerPath]: deezerApi.reducer,
})

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(deezerApi.middleware),
})

store.subscribe(() => {
  saveState(store.getState())
})

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch
