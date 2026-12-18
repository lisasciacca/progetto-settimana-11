import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { SearchResponse, Song } from '../types/music'
import { normalizeText, removeAccents } from '../utils/groupSearchResults'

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
  }),
})

export const { useGetArtistSongsQuery } = deezerApi
