import { configureStore } from '@reduxjs/toolkit'
import homeReducer from './homeSlice'
import likedReducer from './likedSlice'
import searchReducer from './searchSlice'

export const store = configureStore({
  reducer: {
    home: homeReducer,
    search: searchReducer,
    liked: likedReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
