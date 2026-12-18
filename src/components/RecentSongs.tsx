import { useAppDispatch, useAppSelector } from '../store/hooks'
import { playQueue } from '../store/playerSlice'
import Carousel from './Carousel'
import SongCard from './SongCard'

function RecentSongs() {
  const dispatch = useAppDispatch()
  const recentSongs = useAppSelector((state) => state.recent.recentSongs)

  if (recentSongs.length === 0) {
    return null
  }

  return (
    <section className="song-section">
      <h2 className="section-title">Ascoltati di recente</h2>

      <Carousel label="Ascoltati di recente">
        {recentSongs.map((recentSong, recentSongIndex) => (
          <li key={recentSong.id} className="carousel-item-card">
            <SongCard
              song={recentSong}
              onPlay={() => dispatch(playQueue({ songs: recentSongs, startIndex: recentSongIndex }))}
            />
          </li>
        ))}
      </Carousel>
    </section>
  )
}

export default RecentSongs
