import { Alert, Spinner } from 'react-bootstrap'
import { LuPlay } from 'react-icons/lu'
import { Link, useParams } from 'react-router-dom'
import SongRow from '../components/SongRow'
import { useAppDispatch } from '../store/hooks'
import { useGetAlbumQuery } from '../store/deezerApi'
import { playQueue } from '../store/playerSlice'
import { formatTotalDuration } from '../utils/formatDuration'

function AlbumPage() {
  const dispatch = useAppDispatch()
  const { albumId = '' } = useParams()
  const { data: album, isLoading, isError } = useGetAlbumQuery(albumId)

  if (isLoading) {
    return <Spinner animation="border" role="status" variant="light" />
  }

  if (isError || !album) {
    return <Alert variant="danger">Album non trovato o non disponibile. Riprova più tardi.</Alert>
  }

  const releaseYear = album.release_date.slice(0, 4)

  return (
    <section>
      <header className="album-header">
        <img
          className="album-header-cover"
          src={album.cover_big}
          alt={`Copertina dell'album ${album.title}`}
        />
        <div className="album-header-text">
          <p className="album-header-label">Album</p>
          <h2 className="page-title album-header-title">{album.title}</h2>
          <p className="album-header-details">
            <Link to={`/artista/${encodeURIComponent(album.artist.name)}`} className="song-card-artist-link">
              {album.artist.name}
            </Link>
            {' · '}
            {releaseYear} · {album.songs.length} {album.songs.length === 1 ? 'brano' : 'brani'} ·{' '}
            {formatTotalDuration(album.duration)}
          </p>
          <button
            type="button"
            className="action-button action-button-primary"
            onClick={() => dispatch(playQueue({ songs: album.songs, startIndex: 0 }))}
          >
            <LuPlay aria-hidden="true" fill="currentColor" />
            Riproduci album
          </button>
        </div>
      </header>

      <div className="song-row-header" aria-hidden="true">
        <span className="song-row-header-number">#</span>
        <span>Titolo</span>
        <span className="song-row-header-duration">Durata</span>
      </div>
      <ol className="song-row-list">
        {album.songs.map((albumSong, albumSongIndex) => (
          <SongRow
            key={albumSong.id}
            song={albumSong}
            songNumber={albumSongIndex + 1}
            onPlay={() => dispatch(playQueue({ songs: album.songs, startIndex: albumSongIndex }))}
          />
        ))}
      </ol>
    </section>
  )
}

export default AlbumPage
