import type { Album, AlbumWithArtist, Artist, Song } from '../types/music'

export function removeAccents(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '')
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^\p{L}\p{N}]/gu, '')
}

export function getUniqueArtists(songs: Song[], searchQuery: string): Artist[] {
  const artistsById = new Map<number, Artist>()
  const normalizedSearchQuery = normalizeText(searchQuery)

  songs.forEach((song) => {
    const isArtistNameMatching = normalizeText(song.artist.name).includes(normalizedSearchQuery)

    if (isArtistNameMatching && !artistsById.has(song.artist.id)) {
      artistsById.set(song.artist.id, song.artist)
    }
  })

  return [...artistsById.values()]
}

export function getUniqueAlbums(songs: Song[]): AlbumWithArtist[] {
  const albumsById = new Map<Album['id'], AlbumWithArtist>()

  songs.forEach((song) => {
    if (!albumsById.has(song.album.id)) {
      albumsById.set(song.album.id, { album: song.album, artist: song.artist })
    }
  })

  return [...albumsById.values()]
}
