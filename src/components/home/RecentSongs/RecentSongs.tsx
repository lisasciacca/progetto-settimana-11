import { useExplicitFilter } from '../../../context/explicitFilterContext'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { playQueue } from '../../../store/playerSlice'
import Carousel from '../../common/Carousel'
import SongCard from '../../cards/SongCard'
import sectionStyles from '../../../styles/Section.module.css'

function RecentSongs() {
  const dispatch = useAppDispatch()
  const recentSongs = useAppSelector((state) => state.recent.recentSongs)
  const { getVisibleSongs } = useExplicitFilter()
  const visibleSongs = getVisibleSongs(recentSongs)

  if (visibleSongs.length === 0) {
    return null
  }

  return (
    <section className={sectionStyles.songSection}>
      <h2 className={sectionStyles.sectionTitle}>Ascoltati di recente</h2>

      <Carousel label="Ascoltati di recente" isGrowingList>
        {visibleSongs.map((recentSong, recentSongIndex) => (
          <SongCard
            key={recentSong.id}
            song={recentSong}
            onPlay={() => dispatch(playQueue({ songs: visibleSongs, startIndex: recentSongIndex }))}
          />
        ))}
      </Carousel>
    </section>
  )
}

export default RecentSongs
