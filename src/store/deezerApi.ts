import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { SearchResponse, Song } from '../types/music'

export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://striveschool-api.herokuapp.com/api/deezer/' }),
  endpoints: (builder) => ({
    getArtistSongs: builder.query<Song[], string>({
      query: (artistName) => `search?q=${encodeURIComponent(artistName)}`,
      transformResponse: (response: SearchResponse, _meta, artistName) =>
        response.data.filter(
          (song) => song.artist.name.toLowerCase() === artistName.toLowerCase(),
        ),
    }),
  }),
})

export const { useGetArtistSongsQuery } = deezerApi
