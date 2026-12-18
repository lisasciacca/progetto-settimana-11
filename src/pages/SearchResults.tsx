import { useEffect, useState } from 'react'
import { Alert, Col, Form, Row, Spinner } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import AlbumCard from '../components/AlbumCard'
import ArtistCard from '../components/ArtistCard'
import SongCard from '../components/SongCard'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { playQueue } from '../store/playerSlice'
import { searchSongs } from '../store/searchSlice'
import { getUniqueAlbums, getUniqueArtists } from '../utils/groupSearchResults'
import { songSortOptions, sortSongs } from '../utils/sortSongs'
import type { SongSortCriteria } from '../utils/sortSongs'

type SearchFilter = 'songs' | 'artists' | 'albums'

const searchFilterOptions: { filter: SearchFilter; label: string }[] = [
  { filter: 'songs', label: 'Brani' },
  { filter: 'artists', label: 'Artisti' },
  { filter: 'albums', label: 'Album' },
]

function SearchResults() {
  const dispatch = useAppDispatch()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''
  const { songs, status, errorMessage } = useAppSelector((state) => state.search)
  const [sortCriteria, setSortCriteria] = useState<SongSortCriteria>('relevance')
  const [activeFilter, setActiveFilter] = useState<SearchFilter>('songs')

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
  const uniqueArtists = getUniqueArtists(songs, searchQuery)
  const uniqueAlbums = getUniqueAlbums(songs)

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
        <div className="search-toolbar">
          <div className="filter-chips" role="group" aria-label="Filtra i risultati">
            {searchFilterOptions.map((filterOption) => (
              <button
                key={filterOption.filter}
                type="button"
                className={
                  activeFilter === filterOption.filter ? 'filter-chip filter-chip-active' : 'filter-chip'
                }
                aria-pressed={activeFilter === filterOption.filter}
                onClick={() => setActiveFilter(filterOption.filter)}
              >
                {filterOption.label}
              </button>
            ))}
          </div>

          {activeFilter === 'songs' && (
            <Form.Select
              className="sort-select"
              aria-label="Ordina i risultati per"
              value={sortCriteria}
              onChange={(event) => setSortCriteria(event.target.value as SongSortCriteria)}
            >
              {songSortOptions.map((sortOption) => (
                <option key={sortOption.criteria} value={sortOption.criteria}>
                  {sortOption.label}
                </option>
              ))}
            </Form.Select>
          )}
        </div>
      )}

      <Row xs={2} md={3} xl={4} className="g-3">
        {activeFilter === 'songs' &&
          sortedSongs.map((song, songIndex) => (
            <Col key={song.id}>
              <SongCard
                song={song}
                onPlay={() => dispatch(playQueue({ songs: sortedSongs, startIndex: songIndex }))}
              />
            </Col>
          ))}

        {activeFilter === 'artists' &&
          uniqueArtists.map((artist) => (
            <Col key={artist.id}>
              <ArtistCard artist={artist} />
            </Col>
          ))}

        {activeFilter === 'albums' &&
          uniqueAlbums.map((albumWithArtist) => (
            <Col key={albumWithArtist.album.id}>
              <AlbumCard albumWithArtist={albumWithArtist} />
            </Col>
          ))}
      </Row>
    </section>
  )
}

export default SearchResults
