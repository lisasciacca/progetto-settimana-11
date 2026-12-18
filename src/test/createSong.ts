import type { Song } from '../types/music'

export function createSong(overrides: Partial<Song> = {}): Song {
  return {
    id: 1,
    title: 'Song',
    duration: 180,
    rank: 1000,
    preview: 'https://example.com/preview.mp3',
    explicit_lyrics: false,
    artist: { id: 1, name: 'Artist', picture_medium: 'https://example.com/artist.jpg' },
    album: { id: 1, title: 'Album', cover_medium: 'https://example.com/album.jpg' },
    ...overrides,
  }
}

export function createSongs(songCount: number): Song[] {
  return Array.from({ length: songCount }, (_unused, songIndex) =>
    createSong({ id: songIndex + 1, title: `Song ${songIndex + 1}` }),
  )
}
