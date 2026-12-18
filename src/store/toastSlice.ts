import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface ToastState {
  message: string | null
  // Changes at every new toast, so the same message shown twice restarts the timer
  toastId: number
}

const initialState: ToastState = {
  message: null,
  toastId: 0,
}

const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    showToast: (state, action: PayloadAction<string>) => {
      state.message = action.payload
      state.toastId += 1
    },
    hideToast: (state) => {
      state.message = null
    },
  },
})

export const { showToast, hideToast } = toastSlice.actions

export default toastSlice.reducer
