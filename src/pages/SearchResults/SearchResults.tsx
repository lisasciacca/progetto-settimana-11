import { useEffect, useState } from 'react'
import { Alert, Col, Row } from 'react-bootstrap'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { useSearchParams } from 'react-router-dom'
import AlbumCard from '../../components/cards/AlbumCard'
import ArtistCard from '../../components/cards/ArtistCard'
import SongCard from '../../components/cards/SongCard'
import SortMenu from '../../components/common/SortMenu'
import { useExplicitFilter } from '../../context/explicitFilterContext'
import HiddenSongsNotice from '../../components/common/HiddenSongsNotice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { playQueue } from '../../store/playerSlice'
import { searchSongs } from '../../store/searchSlice'
import { getUniqueAlbums, getUniqueArtists } from '../../utils/groupSearchResults'
import { sortSongs } from '../../utils/sortSongs'
import type { SongSortCriteria } from '../../utils/sortSongs'
import sectionStyles from '../../styles/Section.module.css'
import styles from './SearchResults.module.css'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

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
  const { songs: foundSongs, status, errorMessage } = useAppSelector((state) => state.search)
  const { getVisibleSongs } = useExplicitFilter()
  const songs = getVisibleSongs(foundSongs)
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

  useDocumentTitle(searchQuery === '' ? 'Cerca' : `Risultati per “${searchQuery}”`)

  if (searchQuery === '') {
    return <p>Scrivi nel campo di ricerca il nome di un brano o di un artista.</p>
  }

  const sortedSongs = sortSongs(songs, sortCriteria)
  const uniqueArtists = getUniqueArtists(songs, searchQuery)
  const uniqueAlbums = getUniqueAlbums(songs)

  return (
    <section>
      <h1 className={sectionStyles.pageTitle}>Risultati per “{searchQuery}”</h1>

      {status === 'loading' && <LoadingSpinner />}

      {status === 'failed' && (
        <Alert variant="danger">
          {errorMessage}. Non è stato possibile completare la ricerca, riprova più tardi.
        </Alert>
      )}

      {status === 'succeeded' && foundSongs.length === 0 && (
        <p>Nessun brano trovato per “{searchQuery}”.</p>
      )}

      {status === 'succeeded' && foundSongs.length > 0 && songs.length === 0 && <HiddenSongsNotice />}

      {songs.length > 0 && (
        <div className={styles.searchToolbar}>
          <div className={styles.filterChips} role="group" aria-label="Filtra i risultati">
            {searchFilterOptions.map((filterOption) => (
              <button
                key={filterOption.filter}
                type="button"
                className={
                  activeFilter === filterOption.filter ? `${styles.filterChip} ${styles.filterChipActive}` : styles.filterChip
                }
                aria-pressed={activeFilter === filterOption.filter}
                onClick={() => setActiveFilter(filterOption.filter)}
              >
                {filterOption.label}
              </button>
            ))}
          </div>

          {activeFilter === 'songs' && (
            <SortMenu selectedCriteria={sortCriteria} onSelect={setSortCriteria} />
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
