import type { RootState } from './index'

const storageKey = 'musicAppState'

export function loadState(): Partial<RootState> | undefined {
  try {
    const savedState = localStorage.getItem(storageKey)
    if (savedState === null) {
      return undefined
    }

    const parsedState = JSON.parse(savedState)
    if (!Array.isArray(parsedState?.liked?.likedSongs)) {
      return undefined
    }

    return { liked: parsedState.liked }
  } catch {
    return undefined
  }
}

export function saveState(state: RootState) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ liked: state.liked }))
  } catch {
    // Saving is optional: if the storage is full or blocked, the app keeps working
  }
}
