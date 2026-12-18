import { Alert } from 'react-bootstrap'
import LoadingSpinner from '../../common/LoadingSpinner'
import { useExplicitFilter } from '../../../context/explicitFilterContext'
import { useAppDispatch } from '../../../store/hooks'
import { songsPerGenre } from '../../../store/homeSlice'
import type { GenreSongsState } from '../../../store/homeSlice'
import { playQueue } from '../../../store/playerSlice'
import Carousel from '../../common/Carousel'
import HiddenSongsNotice from '../../common/HiddenSongsNotice'
import SongCard from '../../cards/SongCard'
import sectionStyles from '../../../styles/Section.module.css'

interface SongSectionProps {
  title: string
  genreState: GenreSongsState
}

function SongSection({ title, genreState }: SongSectionProps) {
  const dispatch = useAppDispatch()
  const { getVisibleSongs } = useExplicitFilter()
  const visibleSongs = getVisibleSongs(genreState.songs).slice(0, songsPerGenre)

  return (
    <section className={sectionStyles.songSection}>
      <h2 className={sectionStyles.sectionTitle}>{title}</h2>

      {genreState.status === 'loading' && <LoadingSpinner />}

      {genreState.status === 'failed' && (
        <Alert variant="danger">Non è stato possibile caricare i brani. Riprova più tardi.</Alert>
      )}

      {genreState.songs.length > 0 && visibleSongs.length === 0 && <HiddenSongsNotice />}

      {visibleSongs.length > 0 && (
        <Carousel label={title}>
          {visibleSongs.map((song, songIndex) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={() => dispatch(playQueue({ songs: visibleSongs, startIndex: songIndex }))}
            />
          ))}
        </Carousel>
      )}
    </section>
  )
}

export default SongSection
