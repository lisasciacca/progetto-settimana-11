import type { Song } from '../types/music'

export type SongSortCriteria = 'relevance' | 'title' | 'duration'

export const songSortOptions: { criteria: SongSortCriteria; label: string }[] = [
  { criteria: 'relevance', label: 'Rilevanza' },
  { criteria: 'title', label: 'Titolo' },
  { criteria: 'duration', label: 'Durata' },
]

export function sortSongs(songs: Song[], criteria: SongSortCriteria): Song[] {
  if (criteria === 'title') {
    return songs.toSorted((firstSong, secondSong) =>
      firstSong.title.localeCompare(secondSong.title, 'it'),
    )
  }

  if (criteria === 'duration') {
    return songs.toSorted((firstSong, secondSong) => firstSong.duration - secondSong.duration)
  }

  return songs
}
