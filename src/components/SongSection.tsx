import { Alert, Spinner } from 'react-bootstrap'
import { useAppDispatch } from '../store/hooks'
import type { GenreSongsState } from '../store/homeSlice'
import { playQueue } from '../store/playerSlice'
import Carousel from './Carousel'
import SongCard from './SongCard'

interface SongSectionProps {
  title: string
  genreState: GenreSongsState
}

function SongSection({ title, genreState }: SongSectionProps) {
  const dispatch = useAppDispatch()

  return (
    <section className="song-section">
      <h2 className="section-title">{title}</h2>

      {genreState.status === 'loading' && <Spinner animation="border" role="status" variant="light" />}

      {genreState.status === 'failed' && (
        <Alert variant="danger">Non è stato possibile caricare i brani. Riprova più tardi.</Alert>
      )}

      <Carousel label={title}>
        {genreState.songs.map((song, songIndex) => (
          <li key={song.id} className="carousel-item-card">
            <SongCard
              song={song}
              onPlay={() => dispatch(playQueue({ songs: genreState.songs, startIndex: songIndex }))}
            />
          </li>
        ))}
      </Carousel>
    </section>
  )
}

export default SongSection
