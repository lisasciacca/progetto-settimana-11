import type { SearchResponse, Song } from '../types/music'
import { removeAccents } from '../utils/groupSearchResults'

const deezerBaseUrl = 'https://striveschool-api.herokuapp.com/api/deezer'
const deezerSearchUrl = `${deezerBaseUrl}/search`

export async function searchSongsByQuery(
  searchQuery: string,
  abortSignal?: AbortSignal,
): Promise<Song[]> {
  const response = await fetch(`${deezerSearchUrl}?q=${encodeURIComponent(removeAccents(searchQuery))}`, {
    signal: abortSignal,
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const searchResponse: SearchResponse = await response.json()
  return searchResponse.data
}

// Preview links expire after a few minutes, so a saved song needs a fresh one before it can play again
export async function fetchFreshPreviewUrl(songId: number): Promise<string> {
  const response = await fetch(`${deezerBaseUrl}/track/${songId}`)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const track: { preview?: string } = await response.json()

  if (!track.preview) {
    throw new Error('Preview not available')
  }

  return track.preview
}
