import { Alert } from 'react-bootstrap'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { LuHeart, LuPlay } from 'react-icons/lu'
import { Link, useParams } from 'react-router-dom'
import SongRow from '../../components/cards/SongRow'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { useGetAlbumQuery } from '../../store/deezerApi'
import { playQueue } from '../../store/playerSlice'
import { selectIsAlbumSaved, toggleSavedAlbum } from '../../store/savedAlbumsSlice'
import { showToast } from '../../store/toastSlice'
import { formatTotalDuration } from '../../utils/formatDuration'
import CoverImage from '../../components/common/CoverImage'
import sectionStyles from '../../styles/Section.module.css'
import buttonStyles from '../../styles/Buttons.module.css'
import cardStyles from '../../styles/Card.module.css'
import styles from './AlbumPage.module.css'
import { useExplicitFilter } from '../../context/explicitFilterContext'
import HiddenSongsNotice from '../../components/common/HiddenSongsNotice'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import songRowStyles from '../../components/cards/SongRow/SongRow.module.css'

function AlbumPage() {
  const dispatch = useAppDispatch()
  const { albumId = '' } = useParams()
  const { data: album, isLoading, isError } = useGetAlbumQuery(albumId)
  const isAlbumSaved = useAppSelector((state) => selectIsAlbumSaved(state, album?.id ?? 0))
  const { getVisibleSongs } = useExplicitFilter()

  useDocumentTitle(album?.title)

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (isError || !album) {
    return <Alert variant="danger">Album non trovato o non disponibile. Riprova più tardi.</Alert>
  }

  const releaseYear = album.release_date.slice(0, 4)
  const visibleAlbumSongs = getVisibleSongs(album.songs)

  return (
    <section>
      <header className={styles.albumHeader}>
        <CoverImage
          className={styles.albumHeaderCover}
          src={album.cover_big}
          alt={`Copertina dell'album ${album.title}`}
        />
        <div className={styles.albumHeaderText}>
          <p className={styles.albumHeaderLabel}>Album</p>
          <h1 className={`${sectionStyles.pageTitle} ${styles.albumHeaderTitle}`}>{album.title}</h1>
          <p className={styles.albumHeaderDetails}>
            <span className={styles.albumHeaderArtist}>
              <Link to={`/artista/${album.artist.id}`} className={cardStyles.songCardArtistLink}>
                {album.artist.name}
              </Link>
            </span>
            <span className={styles.albumHeaderSeparator}>{' · '}</span>
            {releaseYear} · {album.songs.length} {album.songs.length === 1 ? 'brano' : 'brani'} ·{' '}
            {formatTotalDuration(album.duration)}
          </p>
          <div className={styles.albumHeaderActions}>
            {visibleAlbumSongs.length > 0 && (
              <button
                type="button"
                className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonPrimary}`}
                onClick={() => dispatch(playQueue({ songs: visibleAlbumSongs, startIndex: 0 }))}
              >
                <LuPlay aria-hidden="true" fill="currentColor" />
                Riproduci album
              </button>
            )}
            <button
              type="button"
              className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonSecondary}`}
              aria-pressed={isAlbumSaved}
              onClick={() => {
                dispatch(
                  toggleSavedAlbum({
                    album: { id: album.id, title: album.title, cover_medium: album.cover_medium },
                    artist: album.artist,
                  }),
                )
                dispatch(showToast(isAlbumSaved ? 'Album rimosso dai salvati' : 'Album salvato'))
              }}
            >
              <LuHeart aria-hidden="true" fill={isAlbumSaved ? 'currentColor' : 'none'} />
              {isAlbumSaved ? 'Album salvato' : 'Salva album'}
            </button>
          </div>
        </div>
      </header>

      <div className={songRowStyles.songRowHeader} aria-hidden="true">
        <span className={songRowStyles.songRowHeaderNumber}>#</span>
        <span>Titolo</span>
        <span className={songRowStyles.songRowHeaderDuration}>Durata</span>
      </div>
      <ol className={songRowStyles.songRowList}>
        {visibleAlbumSongs.map((albumSong, albumSongIndex) => (
          <SongRow
            key={albumSong.id}
            song={albumSong}
            songNumber={albumSongIndex + 1}
            onPlay={() => dispatch(playQueue({ songs: visibleAlbumSongs, startIndex: albumSongIndex }))}
          />
        ))}
      </ol>
      {album.songs.length > 0 && visibleAlbumSongs.length === 0 && <HiddenSongsNotice />}
    </section>
  )
}

export default AlbumPage
