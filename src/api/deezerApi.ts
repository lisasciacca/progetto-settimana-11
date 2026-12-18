import type { SearchResponse, Song } from '../types/music'

const deezerSearchUrl = 'https://striveschool-api.herokuapp.com/api/deezer/search'

export async function searchSongsByQuery(
  searchQuery: string,
  abortSignal?: AbortSignal,
): Promise<Song[]> {
  const response = await fetch(`${deezerSearchUrl}?q=${encodeURIComponent(searchQuery)}`, {
    signal: abortSignal,
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const searchResponse: SearchResponse = await response.json()
  return searchResponse.data
}
