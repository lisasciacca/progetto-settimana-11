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

export interface Song {
  id: number
  title: string
  duration: number
  preview: string
  artist: Artist
  album: Album
}

export interface SearchResponse {
  data: Song[]
  total: number
}

export interface AlbumWithArtist {
  album: Album
  artist: Artist
}
