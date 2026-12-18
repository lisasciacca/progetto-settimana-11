import { LuHeart, LuPlay } from 'react-icons/lu'
import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { useLazyGetAlbumQuery } from '../../../store/deezerApi'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { playQueue } from '../../../store/playerSlice'
import { selectIsAlbumSaved, toggleSavedAlbum } from '../../../store/savedAlbumsSlice'
import { showToast } from '../../../store/toastSlice'
import type { AlbumWithArtist } from '../../../types/music'
import CoverImage from '../../common/CoverImage'
import ScrollingText from '../../common/ScrollingText'
import styles from '../../../styles/Card.module.css'

interface AlbumCardProps {
  albumWithArtist: AlbumWithArtist
}

function AlbumCard({ albumWithArtist }: AlbumCardProps) {
  const dispatch = useAppDispatch()
  const { album, artist } = albumWithArtist
  const isSaved = useAppSelector((state) => selectIsAlbumSaved(state, album.id))
  const [loadAlbum] = useLazyGetAlbumQuery()

  const handlePlayClick = async () => {
    try {
      const albumDetails = await loadAlbum(String(album.id), true).unwrap()

      if (albumDetails.songs.length > 0) {
        dispatch(playQueue({ songs: albumDetails.songs, startIndex: 0 }))
      }
    } catch {
      // The album page offers the same songs, so a failed request here is not blocking
    }
  }

  // A click on the card background plays the album, while buttons and links keep their own action
  const handleCardClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('a, button')) {
      return
    }

    handlePlayClick()
  }

  return (
    <article className={`${styles.songCard} ${styles.songCardPlayable} ${styles.cardEnter}`} data-navigable-card onClick={handleCardClick}>
      <div className={`${styles.songCardCoverWrapper} ${styles.albumCoverStack}`}>
        <CoverImage
          className={styles.songCardCover}
          src={album.cover_medium}
          alt={`Copertina dell'album ${album.title}`}
          loading="lazy"
        />
        <span className={styles.albumLabel}>Album</span>
        <button
          type="button"
          className={styles.playButton}
          aria-label={`Riproduci l'album ${album.title}`}
          onClick={handlePlayClick}
        >
          <LuPlay aria-hidden="true" fill="currentColor" className={styles.playButtonIcon} />
        </button>
        <button
          type="button"
          className={isSaved ? `${styles.likeButton} ${styles.likeButtonActive}` : styles.likeButton}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Rimuovi l'album ${album.title} dai salvati` : `Salva l'album ${album.title}`}
          onClick={() => {
            dispatch(toggleSavedAlbum(albumWithArtist))
            dispatch(showToast(isSaved ? 'Album rimosso dai salvati' : 'Album salvato'))
          }}
        >
          <LuHeart aria-hidden="true" fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <h3 className={styles.songCardTitle}>
        <ScrollingText scrollKey={album.id} playOnHover>
          <Link to={`/album/${album.id}`} className={styles.albumCardLink}>
            {album.title}
          </Link>
        </ScrollingText>
      </h3>
      <p className={styles.songCardArtist}>
        <Link to={`/artista/${artist.id}`} className={styles.songCardArtistLink}>
          {artist.name}
        </Link>
      </p>
    </article>
  )
}

export default AlbumCard
