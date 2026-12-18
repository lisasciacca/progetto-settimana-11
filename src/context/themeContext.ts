import { createContext, useContext } from 'react'
import type { Theme } from '../utils/themePreference'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const themeContextValue = useContext(ThemeContext)

  if (themeContextValue === null) {
    throw new Error('useTheme must be used inside a ThemeProvider')
  }

  return themeContextValue
}
