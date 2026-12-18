import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { AlbumDetails, Artist, SearchResponse, Song } from '../types/music'
import { normalizeText, removeAccents } from '../utils/groupSearchResults'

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
    getArtistSongs: builder.query<Song[], string>({
      query: (artistName) => `search?q=${encodeURIComponent(removeAccents(artistName))}`,
      transformResponse: (response: SearchResponse, _meta, artistName) =>
        response.data.filter(
          (song) => normalizeText(song.artist.name) === normalizeText(artistName),
        ),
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

export const { useGetArtistSongsQuery, useGetAlbumQuery } = deezerApi
