import type { Album, AlbumWithArtist, Artist, Song } from '../types/music'

export function getUniqueArtists(songs: Song[]): Artist[] {
  const artistsById = new Map<number, Artist>()

  songs.forEach((song) => {
    if (!artistsById.has(song.artist.id)) {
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
