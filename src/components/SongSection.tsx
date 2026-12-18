import { Alert, Col, Row, Spinner } from 'react-bootstrap'
import type { GenreSongsState } from '../store/homeSlice'
import SongCard from './SongCard'

interface SongSectionProps {
  title: string
  genreState: GenreSongsState
}

function SongSection({ title, genreState }: SongSectionProps) {
  return (
    <section className="song-section">
      <h2 className="section-title">{title}</h2>

      {genreState.status === 'loading' && <Spinner animation="border" role="status" variant="light" />}

      {genreState.status === 'failed' && (
        <Alert variant="danger">Non è stato possibile caricare i brani. Riprova più tardi.</Alert>
      )}

      <Row xs={2} md={3} xl={4} className="g-3">
        {genreState.songs.map((song) => (
          <Col key={song.id}>
            <SongCard song={song} />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default SongSection
