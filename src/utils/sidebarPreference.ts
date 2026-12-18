const storageKey = 'sidebarCollapsed'

export function loadIsSidebarCollapsed(): boolean {
  try {
    return localStorage.getItem(storageKey) === 'true'
  } catch {
    return false
  }
}

export function saveIsSidebarCollapsed(isSidebarCollapsed: boolean) {
  try {
    localStorage.setItem(storageKey, String(isSidebarCollapsed))
  } catch {
    // The preference is only a convenience: if storage is unavailable it is simply not saved.
  }
}
