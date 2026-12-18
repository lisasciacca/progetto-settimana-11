import { Link } from 'react-router-dom'
import type { Artist } from '../types/music'
import CoverImage from './CoverImage'

interface ArtistCardProps {
  artist: Artist
}

function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link to={`/artista/${artist.id}`} className="artist-card">
      <CoverImage
        className="artist-card-picture"
        icon="person"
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
