import { useEffect, useState } from 'react'
import { Alert, Button, ButtonGroup, Col, Row, Spinner } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import SongCard from '../components/SongCard'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { playQueue } from '../store/playerSlice'
import { searchSongs } from '../store/searchSlice'
import { songSortOptions, sortSongs } from '../utils/sortSongs'
import type { SongSortCriteria } from '../utils/sortSongs'

function SearchResults() {
  const dispatch = useAppDispatch()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''
  const { songs, status, errorMessage } = useAppSelector((state) => state.search)
  const [sortCriteria, setSortCriteria] = useState<SongSortCriteria>('relevance')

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

  const sortedSongs = sortSongs(songs, sortCriteria)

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

      {songs.length > 0 && (
        <ButtonGroup className="mb-3" role="group" aria-label="Ordina i risultati per">
          {songSortOptions.map((sortOption) => (
            <Button
              key={sortOption.criteria}
              variant="outline-light"
              active={sortCriteria === sortOption.criteria}
              aria-pressed={sortCriteria === sortOption.criteria}
              onClick={() => setSortCriteria(sortOption.criteria)}
            >
              {sortOption.label}
            </Button>
          ))}
        </ButtonGroup>
      )}

      <Row xs={2} md={3} xl={4} className="g-3">
        {sortedSongs.map((song, songIndex) => (
          <Col key={song.id}>
            <SongCard
              song={song}
              onPlay={() => dispatch(playQueue({ songs: sortedSongs, startIndex: songIndex }))}
            />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default SearchResults
