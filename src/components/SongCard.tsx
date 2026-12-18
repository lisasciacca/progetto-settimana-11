import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsSongLiked, toggleLikedSong } from '../store/likedSlice'
import type { Song } from '../types/music'

interface SongCardProps {
  song: Song
}

function SongCard({ song }: SongCardProps) {
  const dispatch = useAppDispatch()
  const isLiked = useAppSelector((state) => selectIsSongLiked(state, song.id))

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
      <button
        type="button"
        className={isLiked ? 'like-button like-button-active' : 'like-button'}
        aria-pressed={isLiked}
        aria-label={isLiked ? `Rimuovi ${song.title} dai preferiti` : `Aggiungi ${song.title} ai preferiti`}
        onClick={() => dispatch(toggleLikedSong(song))}
      >
        {isLiked ? '♥' : '♡'}
      </button>
    </article>
  )
}

export default SongCard
