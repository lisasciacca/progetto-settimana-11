import { useEffect } from 'react'
import HeroBanner from '../../components/home/HeroBanner'
import LikedSongs from '../../components/home/LikedSongs'
import PopularAlbums from '../../components/home/PopularAlbums'
import RecentSongs from '../../components/home/RecentSongs'
import SongSection from '../../components/home/SongSection'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { fetchGenreSongs, homeGenres } from '../../store/homeSlice'

function Home() {
  const dispatch = useAppDispatch()
  const songsByGenre = useAppSelector((state) => state.home.songsByGenre)

  useEffect(() => {
    for (const genre of homeGenres) {
      if (songsByGenre[genre.genreId].status === 'idle') {
        dispatch(fetchGenreSongs(genre))
      }
    }
  }, [dispatch, songsByGenre])

  return (
    <div>
      <HeroBanner />
      <RecentSongs />
      {homeGenres.map((genre) => (
        <SongSection key={genre.genreId} title={genre.title} genreState={songsByGenre[genre.genreId]} />
      ))}
      <PopularAlbums />
      <LikedSongs />
    </div>
  )
}

export default Home
