import { useState } from 'react'
import type { ReactNode } from 'react'
import type { Song } from '../types/music'
import { loadIsExplicitHidden, saveIsExplicitHidden } from '../utils/explicitPreference'
import { ExplicitFilterContext } from './explicitFilterContext'

interface ExplicitFilterProviderProps {
  children: ReactNode
}

function ExplicitFilterProvider({ children }: ExplicitFilterProviderProps) {
  const [isExplicitHidden, setIsExplicitHidden] = useState(loadIsExplicitHidden)

  const toggleExplicitHidden = () => {
    const newIsExplicitHidden = !isExplicitHidden
    setIsExplicitHidden(newIsExplicitHidden)
    saveIsExplicitHidden(newIsExplicitHidden)
  }

  const getVisibleSongs = (songs: Song[]) =>
    isExplicitHidden ? songs.filter((song) => !song.explicit_lyrics) : songs

  return (
    <ExplicitFilterContext.Provider value={{ isExplicitHidden, toggleExplicitHidden, getVisibleSongs }}>
      {children}
    </ExplicitFilterContext.Provider>
  )
}

export default ExplicitFilterProvider
