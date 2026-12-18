import { Alert, Spinner } from 'react-bootstrap'
import { LuHeart, LuPlay } from 'react-icons/lu'
import { Link, useParams } from 'react-router-dom'
import SongRow from '../components/SongRow'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { useGetAlbumQuery } from '../store/deezerApi'
import { playQueue } from '../store/playerSlice'
import { selectIsAlbumSaved, toggleSavedAlbum } from '../store/savedAlbumsSlice'
import { formatTotalDuration } from '../utils/formatDuration'
import CoverImage from '../components/CoverImage'

function AlbumPage() {
  const dispatch = useAppDispatch()
  const { albumId = '' } = useParams()
  const { data: album, isLoading, isError } = useGetAlbumQuery(albumId)
  const isAlbumSaved = useAppSelector((state) => selectIsAlbumSaved(state, album?.id ?? 0))

  if (isLoading) {
    return <Spinner animation="border" role="status" />
  }

  if (isError || !album) {
    return <Alert variant="danger">Album non trovato o non disponibile. Riprova più tardi.</Alert>
  }

  const releaseYear = album.release_date.slice(0, 4)

  return (
    <section>
      <header className="album-header">
        <CoverImage
          className="album-header-cover"
          src={album.cover_big}
          alt={`Copertina dell'album ${album.title}`}
        />
        <div className="album-header-text">
          <p className="album-header-label">Album</p>
          <h2 className="page-title album-header-title">{album.title}</h2>
          <p className="album-header-details">
            <Link to={`/artista/${album.artist.id}`} className="song-card-artist-link">
              {album.artist.name}
            </Link>
            {' · '}
            {releaseYear} · {album.songs.length} {album.songs.length === 1 ? 'brano' : 'brani'} ·{' '}
            {formatTotalDuration(album.duration)}
          </p>
          <div className="album-header-actions">
            <button
              type="button"
              className="action-button action-button-primary"
              onClick={() => dispatch(playQueue({ songs: album.songs, startIndex: 0 }))}
            >
              <LuPlay aria-hidden="true" fill="currentColor" />
              Riproduci album
            </button>
            <button
              type="button"
              className="action-button action-button-secondary"
              aria-pressed={isAlbumSaved}
              onClick={() =>
                dispatch(
                  toggleSavedAlbum({
                    album: { id: album.id, title: album.title, cover_medium: album.cover_medium },
                    artist: album.artist,
                  }),
                )
              }
            >
              <LuHeart aria-hidden="true" fill={isAlbumSaved ? 'currentColor' : 'none'} />
              {isAlbumSaved ? 'Album salvato' : 'Salva album'}
            </button>
          </div>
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
