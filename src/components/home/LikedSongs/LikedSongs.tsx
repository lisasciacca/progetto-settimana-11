import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectLikedSongs } from '../../../store/likedSlice'
import { playQueue } from '../../../store/playerSlice'
import Carousel from '../../common/Carousel'
import SongCard from '../../cards/SongCard'
import sectionStyles from '../../../styles/Section.module.css'

function LikedSongs() {
  const dispatch = useAppDispatch()
  const likedSongs = useAppSelector(selectLikedSongs)

  if (likedSongs.length === 0) {
    return null
  }

  return (
    <section className={sectionStyles.songSection}>
      <h2 className={sectionStyles.sectionTitle}>I tuoi preferiti</h2>

      <Carousel label="I tuoi preferiti">
        {likedSongs.map((likedSong, likedSongIndex) => (
          <SongCard
            key={likedSong.id}
            song={likedSong}
            onPlay={() => dispatch(playQueue({ songs: likedSongs, startIndex: likedSongIndex }))}
          />
        ))}
      </Carousel>
    </section>
  )
}

export default LikedSongs
