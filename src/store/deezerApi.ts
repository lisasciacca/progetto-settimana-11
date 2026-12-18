import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Album, AlbumDetails, Artist, ArtistDetails, Song } from '../types/music'

// Songs of the artist endpoints come without the artist: the page adds it
type ArtistTopSong = Omit<Song, 'artist'>

// More songs are asked than shown, so after hiding the explicit ones there are still enough
export const topSongsPerArtist = 10
const topSongsRequestedPerArtist = 50

interface AlbumApiResponse {
  id: number
  title: string
  cover_medium: string
  cover_big: string
  release_date: string
  duration: number
  artist: Artist
  tracks?: { data: Omit<Song, 'album'>[] }
  error?: unknown
}

export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://striveschool-api.herokuapp.com/api/deezer/' }),
  endpoints: (builder) => ({
    getArtist: builder.query<ArtistDetails, string>({
      query: (artistId) => `artist/${artistId}`,
      transformResponse: (response: ArtistDetails & { error?: unknown }) => {
        // Deezer answers 200 with an "error" field when the artist does not exist
        if (response.error) {
          throw new Error('Artist not found')
        }

        return response
      },
    }),
    getArtistTopSongs: builder.query<ArtistTopSong[], string>({
      query: (artistId) => `artist/${artistId}/top?limit=${topSongsRequestedPerArtist}`,
      transformResponse: (response: { data: ArtistTopSong[] }) => response.data,
    }),
    getArtistAlbums: builder.query<Album[], string>({
      query: (artistId) => `artist/${artistId}/albums?limit=50`,
      transformResponse: (response: { data: (Album & { release_date: string })[] }) =>
        response.data
          .toSorted((firstAlbum, secondAlbum) => secondAlbum.release_date.localeCompare(firstAlbum.release_date))
          .map((album) => ({ id: album.id, title: album.title, cover_medium: album.cover_medium })),
    }),
    getAlbum: builder.query<AlbumDetails, string>({
      query: (albumId) => `album/${albumId}`,
      transformResponse: (response: AlbumApiResponse) => {
        // Deezer answers 200 with an "error" field when the album does not exist
        if (response.error || !response.tracks) {
          throw new Error('Album not found')
        }

        // Tracks inside an album come without cover and artist photo: we complete them with the album data
        const albumSummary = {
          id: response.id,
          title: response.title,
          cover_medium: response.cover_medium,
        }
        const songs: Song[] = response.tracks.data.map((track) => ({
          ...track,
          artist: { ...response.artist, id: track.artist.id, name: track.artist.name },
          album: albumSummary,
        }))

        return {
          id: response.id,
          title: response.title,
          cover_medium: response.cover_medium,
          cover_big: response.cover_big,
          release_date: response.release_date,
          duration: response.duration,
          artist: response.artist,
          songs,
        }
      },
    }),
  }),
})

export const {
  useGetArtistQuery,
  useGetArtistTopSongsQuery,
  useLazyGetArtistTopSongsQuery,
  useGetArtistAlbumsQuery,
  useGetAlbumQuery,
  useLazyGetAlbumQuery,
} = deezerApi
