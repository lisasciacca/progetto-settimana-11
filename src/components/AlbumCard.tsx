import { LuHeart } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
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

  return (
    <article className="song-card">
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
