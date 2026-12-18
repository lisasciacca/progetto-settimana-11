import { LuPlay, LuTrash2 } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import AlbumCard from '../../components/cards/AlbumCard'
import SongCard from '../../components/cards/SongCard'
import { useExplicitFilter } from '../../context/explicitFilterContext'
import HiddenSongsNotice from '../../components/common/HiddenSongsNotice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  clearLikedSongs,
  selectLikedSongs,
  selectLikedSongsCount,
} from '../../store/likedSlice'
import { playQueue } from '../../store/playerSlice'
import { selectSavedAlbums } from '../../store/savedAlbumsSlice'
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

  useDocumentTitle('Preferiti')

  return (
    <section>
      <h1 className={sectionStyles.pageTitle}>I tuoi preferiti</h1>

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
                    Riproduci tutti
                  </button>
                )}
                <button
                  type="button"
                  className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonSecondary}`}
                  onClick={() => {
                    dispatch(clearLikedSongs())
                    dispatch(showToast('Preferiti svuotati'))
                  }}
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
              <h3 className={`${sectionStyles.sectionTitle} ${styles.favoritesAlbumsTitle}`}>Album salvati</h3>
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
    </section>
  )
}

export default Favorites
