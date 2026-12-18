import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectLikedSongs } from '../store/likedSlice'
import { playQueue } from '../store/playerSlice'
import Carousel from './Carousel'
import SongCard from './SongCard'

function LikedSongs() {
  const dispatch = useAppDispatch()
  const likedSongs = useAppSelector(selectLikedSongs)

  if (likedSongs.length === 0) {
    return null
  }

  return (
    <section className="song-section">
      <h2 className="section-title">I tuoi preferiti</h2>

      <Carousel label="I tuoi preferiti">
        {likedSongs.map((likedSong, likedSongIndex) => (
          <li key={likedSong.id} className="carousel-item-card">
            <SongCard
              song={likedSong}
              onPlay={() => dispatch(playQueue({ songs: likedSongs, startIndex: likedSongIndex }))}
            />
          </li>
        ))}
      </Carousel>
    </section>
  )
}

export default LikedSongs
