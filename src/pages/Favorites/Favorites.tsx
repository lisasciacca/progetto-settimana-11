import { useState } from 'react'
import { LuPlay, LuTrash2 } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import AlbumCard from '../../components/cards/AlbumCard'
import SongCard from '../../components/cards/SongCard'
import { useExplicitFilter } from '../../context/explicitFilterContext'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import HiddenSongsNotice from '../../components/common/HiddenSongsNotice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  clearLikedSongs,
  selectLikedSongs,
  selectLikedSongsCount,
} from '../../store/likedSlice'
import { playQueue } from '../../store/playerSlice'
import { clearSavedAlbums, selectSavedAlbums } from '../../store/savedAlbumsSlice'
import { showToast } from '../../store/toastSlice'
import { formatTotalDuration } from '../../utils/formatDuration'
import sectionStyles from '../../styles/Section.module.css'
import buttonStyles from '../../styles/Buttons.module.css'
import styles from './Favorites.module.css'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

function Favorites() {
  const dispatch = useAppDispatch()
  const allLikedSongs = useAppSelector(selectLikedSongs)
  const likedSongsCount = useAppSelector(selectLikedSongsCount)
  const { getVisibleSongs } = useExplicitFilter()
  const likedSongs = getVisibleSongs(allLikedSongs)
  const likedSongsTotalDuration = likedSongs.reduce((totalDuration, likedSong) => totalDuration + likedSong.duration, 0)
  const savedAlbums = useAppSelector(selectSavedAlbums)
  const [isClearAlbumsDialogOpen, setIsClearAlbumsDialogOpen] = useState(false)
  const [isClearSongsDialogOpen, setIsClearSongsDialogOpen] = useState(false)

  const handleClearSongsConfirm = () => {
    dispatch(clearLikedSongs())
    setIsClearSongsDialogOpen(false)
    dispatch(showToast('Brani preferiti svuotati'))
  }

  const handleClearAlbumsConfirm = () => {
    dispatch(clearSavedAlbums())
    setIsClearAlbumsDialogOpen(false)
    dispatch(showToast('Album salvati svuotati'))
  }

  useDocumentTitle('Preferiti')

  return (
    <section>
      <h1 className={`${sectionStyles.pageTitle} ${styles.favoritesTitle}`}>I tuoi preferiti</h1>

      {likedSongsCount === 0 && savedAlbums.length === 0 ? (
        <p>
          Nessun brano o album tra i preferiti: tocca il cuore su un brano o su un album per salvarlo.{' '}
          <Link to="/">Torna alla home</Link>
        </p>
      ) : (
        <>
          {likedSongsCount > 0 && (
            <>
              <div className={styles.favoritesSummary}>
                <p className={styles.favoritesSummaryText}>
                  {likedSongs.length} {likedSongs.length === 1 ? 'brano' : 'brani'} ·{' '}
                  {formatTotalDuration(likedSongsTotalDuration)}
                </p>
                {likedSongs.length > 0 && (
                  <button
                    type="button"
                    className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonPrimary}`}
                    onClick={() => dispatch(playQueue({ songs: likedSongs, startIndex: 0 }))}
                  >
                    <LuPlay aria-hidden="true" fill="currentColor" />
                    Riproduci<span className={styles.favoritesPlayAllExtraWord}> tutti</span>
                  </button>
                )}
                <button
                  type="button"
                  className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonSecondary}`}
                  onClick={() => setIsClearSongsDialogOpen(true)}
                >
                  <LuTrash2 aria-hidden="true" />
                  Svuota
                </button>
              </div>

              {likedSongs.length === 0 && <HiddenSongsNotice />}

              <ul className={sectionStyles.songGrid}>
                {likedSongs.map((likedSong, likedSongIndex) => (
                  <li key={likedSong.id}>
                    <SongCard
                      song={likedSong}
                      onPlay={() => dispatch(playQueue({ songs: likedSongs, startIndex: likedSongIndex }))}
                    />
                  </li>
                ))}
              </ul>
            </>
          )}

          {savedAlbums.length > 0 && (
            <>
              <div className={styles.favoritesAlbumsHeader}>
                <h3 className={`${sectionStyles.sectionTitle} ${styles.favoritesAlbumsTitle}`}>Album salvati</h3>
                <button
                  type="button"
                  className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonSecondary}`}
                  onClick={() => setIsClearAlbumsDialogOpen(true)}
                >
                  <LuTrash2 aria-hidden="true" />
                  Svuota album
                </button>
              </div>
              <ul className={sectionStyles.songGrid}>
                {savedAlbums.map((savedAlbum) => (
                  <li key={savedAlbum.album.id}>
                    <AlbumCard albumWithArtist={savedAlbum} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}

      <ConfirmDialog
        isOpen={isClearSongsDialogOpen}
        title="Svuotare i brani preferiti?"
        message={`Stai per togliere ${likedSongsCount} ${likedSongsCount === 1 ? 'brano preferito' : 'brani preferiti'}. L'operazione non si può annullare.`}
        confirmLabel="Svuota brani"
        onConfirm={handleClearSongsConfirm}
        onCancel={() => setIsClearSongsDialogOpen(false)}
      />

      <ConfirmDialog
        isOpen={isClearAlbumsDialogOpen}
        title="Svuotare gli album salvati?"
        message={`Stai per togliere ${savedAlbums.length} ${savedAlbums.length === 1 ? 'album salvato' : 'album salvati'}. L'operazione non si può annullare.`}
        confirmLabel="Svuota album"
        onConfirm={handleClearAlbumsConfirm}
        onCancel={() => setIsClearAlbumsDialogOpen(false)}
      />
    </section>
  )
}

export default Favorites
