import { Alert, Spinner } from 'react-bootstrap'
import { useAppDispatch } from '../../../store/hooks'
import type { GenreSongsState } from '../../../store/homeSlice'
import { playQueue } from '../../../store/playerSlice'
import Carousel from '../../common/Carousel'
import SongCard from '../../cards/SongCard'
import sectionStyles from '../../../styles/Section.module.css'

interface SongSectionProps {
  title: string
  genreState: GenreSongsState
}

function SongSection({ title, genreState }: SongSectionProps) {
  const dispatch = useAppDispatch()

  return (
    <section className={sectionStyles.songSection}>
      <h2 className={sectionStyles.sectionTitle}>{title}</h2>

      {genreState.status === 'loading' && <Spinner animation="border" role="status" />}

      {genreState.status === 'failed' && (
        <Alert variant="danger">Non è stato possibile caricare i brani. Riprova più tardi.</Alert>
      )}

      <Carousel label={title}>
        {genreState.songs.map((song, songIndex) => (
          <SongCard
            key={song.id}
            song={song}
            onPlay={() => dispatch(playQueue({ songs: genreState.songs, startIndex: songIndex }))}
          />
        ))}
      </Carousel>
    </section>
  )
}

export default SongSection
