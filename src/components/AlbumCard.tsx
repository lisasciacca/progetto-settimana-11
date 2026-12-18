import { Link } from 'react-router-dom'
import type { AlbumWithArtist } from '../types/music'

interface AlbumCardProps {
  albumWithArtist: AlbumWithArtist
}

function AlbumCard({ albumWithArtist }: AlbumCardProps) {
  const { album, artist } = albumWithArtist

  return (
    <article className="song-card">
      <img
        className="song-card-cover"
        src={album.cover_medium}
        alt={`Copertina dell'album ${album.title}`}
        loading="lazy"
      />
      <h3 className="song-card-title">
        <Link to={`/album/${album.id}`} className="album-card-link">
          {album.title}
        </Link>
      </h3>
      <p className="song-card-artist">
        <Link to={`/artista/${encodeURIComponent(artist.name)}`} className="song-card-artist-link">
          {artist.name}
        </Link>
      </p>
    </article>
  )
}

export default AlbumCard
