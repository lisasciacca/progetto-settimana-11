export type Theme = 'dark' | 'light'

const storageKey = 'theme'

export function loadTheme(): Theme {
  try {
    return localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(storageKey, theme)
  } catch {
    // The preference is only a convenience: if storage is unavailable it is simply not saved.
  }
}
