import { useEffect } from 'react'
import { Alert, Col, Row, Spinner } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import SongCard from '../components/SongCard'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { searchSongs } from '../store/searchSlice'

function SearchResults() {
  const dispatch = useAppDispatch()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''
  const { songs, status, errorMessage } = useAppSelector((state) => state.search)

  useEffect(() => {
    if (searchQuery === '') {
      return
    }

    const searchRequest = dispatch(searchSongs(searchQuery))

    return () => {
      searchRequest.abort()
    }
  }, [dispatch, searchQuery])

  if (searchQuery === '') {
    return <p>Scrivi nel campo di ricerca il nome di un brano o di un artista.</p>
  }

  return (
    <section>
      <h2 className="page-title">Risultati per “{searchQuery}”</h2>

      {status === 'loading' && <Spinner animation="border" role="status" variant="light" />}

      {status === 'failed' && (
        <Alert variant="danger">
          {errorMessage}. Non è stato possibile completare la ricerca, riprova più tardi.
        </Alert>
      )}

      {status === 'succeeded' && songs.length === 0 && (
        <p>Nessun brano trovato per “{searchQuery}”.</p>
      )}

      <Row xs={2} md={3} xl={4} className="g-3">
        {songs.map((song) => (
          <Col key={song.id}>
            <SongCard song={song} />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default SearchResults
