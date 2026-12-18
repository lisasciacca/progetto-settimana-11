import { Alert, Col, Row, Spinner } from 'react-bootstrap'
import { useAppDispatch } from '../store/hooks'
import type { GenreSongsState } from '../store/homeSlice'
import { playQueue } from '../store/playerSlice'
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

      <Row xs={2} md={3} xl={4} className="g-3">
        {genreState.songs.map((song, songIndex) => (
          <Col key={song.id}>
            <SongCard
              song={song}
              onPlay={() => dispatch(playQueue({ songs: genreState.songs, startIndex: songIndex }))}
            />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default SongSection
