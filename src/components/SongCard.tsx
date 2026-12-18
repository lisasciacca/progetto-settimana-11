import type { Song } from '../types/music'

interface SongCardProps {
  song: Song
}

function SongCard({ song }: SongCardProps) {
  return (
    <article className="song-card">
      <img
        className="song-card-cover"
        src={song.album.cover_medium}
        alt={`Copertina dell'album ${song.album.title}`}
        loading="lazy"
      />
      <h3 className="song-card-title">{song.title}</h3>
      <p className="song-card-artist">{song.artist.name}</p>
    </article>
  )
}

export default SongCard
