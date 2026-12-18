export interface Artist {
  id: number
  name: string
  picture_medium: string
}

export interface Album {
  id: number
  title: string
  cover_medium: string
}

export interface ArtistDetails extends Artist {
  picture_xl: string
  nb_fan: number
  nb_album: number
}

export interface Song {
  id: number
  title: string
  duration: number
  rank: number
  preview: string
  explicit_lyrics: boolean
  artist: Artist
  album: Album
}

export interface SearchResponse {
  data: Song[]
  total: number
}

export interface AlbumDetails {
  id: number
  title: string
  cover_medium: string
  cover_big: string
  release_date: string
  duration: number
  artist: Artist
  songs: Song[]
}

export interface AlbumWithArtist {
  album: Album
  artist: Artist
}
