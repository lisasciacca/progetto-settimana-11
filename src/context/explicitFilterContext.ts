import { createContext, useContext } from 'react'
import type { Song } from '../types/music'

interface ExplicitFilterContextValue {
  isExplicitHidden: boolean
  toggleExplicitHidden: () => void
  getVisibleSongs: (songs: Song[]) => Song[]
}

export const ExplicitFilterContext = createContext<ExplicitFilterContextValue | null>(null)

export function useExplicitFilter(): ExplicitFilterContextValue {
  const explicitFilterContextValue = useContext(ExplicitFilterContext)

  if (explicitFilterContextValue === null) {
    throw new Error('useExplicitFilter must be used inside an ExplicitFilterProvider')
  }

  return explicitFilterContextValue
}
