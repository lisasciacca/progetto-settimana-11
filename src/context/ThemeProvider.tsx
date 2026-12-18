import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { loadTheme, saveTheme } from '../utils/themePreference'
import type { Theme } from '../utils/themePreference'
import { ThemeContext } from './themeContext'

interface ThemeProviderProps {
  children: ReactNode
}

function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(loadTheme)

  // Bootstrap and our own colors both read this attribute on the <html> element
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const newTheme: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    saveTheme(newTheme)
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export default ThemeProvider
