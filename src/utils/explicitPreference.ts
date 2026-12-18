const storageKey = 'hideExplicit'

export function loadIsExplicitHidden(): boolean {
  try {
    return localStorage.getItem(storageKey) === 'true'
  } catch {
    return false
  }
}

export function saveIsExplicitHidden(isExplicitHidden: boolean) {
  try {
    localStorage.setItem(storageKey, String(isExplicitHidden))
  } catch {
    // The preference is only a convenience: if storage is unavailable it is simply not saved.
  }
}
