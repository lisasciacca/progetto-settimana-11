import { Alert, Col, Row, Spinner } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import SongCard from '../components/SongCard'
import { useAppDispatch } from '../store/hooks'
import { useGetArtistSongsQuery } from '../store/deezerApi'
import { playQueue } from '../store/playerSlice'

function ArtistPage() {
  const dispatch = useAppDispatch()
  const { artistName = '' } = useParams()
  const { data: artistSongs = [], isLoading, isError } = useGetArtistSongsQuery(artistName)

  return (
    <section>
      <h2 className="page-title">{artistName}</h2>

      {isLoading && <Spinner animation="border" role="status" variant="light" />}

      {isError && (
        <Alert variant="danger">Non è stato possibile caricare i brani dell'artista. Riprova più tardi.</Alert>
      )}

      {!isLoading && !isError && artistSongs.length === 0 && (
        <p>Nessun brano trovato per questo artista.</p>
      )}

      <Row xs={2} md={3} xl={4} className="g-3">
        {artistSongs.map((artistSong, artistSongIndex) => (
          <Col key={artistSong.id}>
            <SongCard
              song={artistSong}
              onPlay={() => dispatch(playQueue({ songs: artistSongs, startIndex: artistSongIndex }))}
            />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default ArtistPage
