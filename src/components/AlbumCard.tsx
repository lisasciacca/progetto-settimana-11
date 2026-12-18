import { LuHeart, LuPlay } from 'react-icons/lu'
import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { useLazyGetAlbumQuery } from '../store/deezerApi'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { playQueue } from '../store/playerSlice'
import { selectIsAlbumSaved, toggleSavedAlbum } from '../store/savedAlbumsSlice'
import type { AlbumWithArtist } from '../types/music'
import CoverImage from './CoverImage'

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
    <article className="song-card song-card-playable" onClick={handleCardClick}>
      <div className="song-card-cover-wrapper album-cover-stack">
        <CoverImage
          className="song-card-cover"
          src={album.cover_medium}
          alt={`Copertina dell'album ${album.title}`}
          loading="lazy"
        />
        <span className="album-label">Album</span>
        <button
          type="button"
          className="play-button"
          aria-label={`Riproduci l'album ${album.title}`}
          onClick={handlePlayClick}
        >
          <LuPlay aria-hidden="true" fill="currentColor" className="play-button-icon" />
        </button>
        <button
          type="button"
          className={isSaved ? 'like-button like-button-active' : 'like-button'}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Rimuovi l'album ${album.title} dai salvati` : `Salva l'album ${album.title}`}
          onClick={() => dispatch(toggleSavedAlbum(albumWithArtist))}
        >
          <LuHeart aria-hidden="true" fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <h3 className="song-card-title">
        <Link to={`/album/${album.id}`} className="album-card-link">
          {album.title}
        </Link>
      </h3>
      <p className="song-card-artist">
        <Link to={`/artista/${artist.id}`} className="song-card-artist-link">
          {artist.name}
        </Link>
      </p>
    </article>
  )
}

export default AlbumCard
