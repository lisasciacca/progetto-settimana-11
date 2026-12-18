import { Link } from 'react-router-dom'
import type { Artist } from '../types/music'

interface ArtistCardProps {
  artist: Artist
}

function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link to={`/artista/${encodeURIComponent(artist.name)}`} className="artist-card">
      <img
        className="artist-card-picture"
        src={artist.picture_medium}
        alt={`Foto di ${artist.name}`}
        loading="lazy"
      />
      <h3 className="song-card-title">{artist.name}</h3>
      <p className="song-card-artist">Artista</p>
    </Link>
  )
}

export default ArtistCard
