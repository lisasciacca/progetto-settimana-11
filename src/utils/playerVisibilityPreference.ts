const storageKey = 'isPlayerHidden'

export function loadIsPlayerHidden(): boolean {
  try {
    return localStorage.getItem(storageKey) === 'true'
  } catch {
    return false
  }
}

export function saveIsPlayerHidden(isPlayerHidden: boolean) {
  try {
    localStorage.setItem(storageKey, String(isPlayerHidden))
  } catch {
    // The preference is only a convenience: if storage is unavailable it is simply not saved.
  }
}
