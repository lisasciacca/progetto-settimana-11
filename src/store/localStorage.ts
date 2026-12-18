import type { RootState } from './index'

const storageKey = 'musicAppState'

export function loadState(): Partial<RootState> | undefined {
  try {
    const savedState = localStorage.getItem(storageKey)
    if (savedState === null) {
      return undefined
    }

    const parsedState = JSON.parse(savedState)
    const loadedState: Partial<RootState> = {}

    if (Array.isArray(parsedState?.liked?.likedSongs)) {
      loadedState.liked = parsedState.liked
    }
    if (Array.isArray(parsedState?.recent?.recentSongs)) {
      loadedState.recent = parsedState.recent
    }
    if (Array.isArray(parsedState?.savedAlbums?.savedAlbums)) {
      loadedState.savedAlbums = parsedState.savedAlbums
    }

    return loadedState
  } catch {
    return undefined
  }
}

export function saveState(state: RootState) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ liked: state.liked, recent: state.recent, savedAlbums: state.savedAlbums }))
  } catch {
    // Saving is optional: if the storage is full or blocked, the app keeps working
  }
}
