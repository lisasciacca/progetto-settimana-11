import { LuHeart, LuPlay } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsSongLiked, toggleLikedSong } from '../store/likedSlice'
import type { Song } from '../types/music'

interface SongCardProps {
  song: Song
  onPlay: () => void
}

function SongCard({ song, onPlay }: SongCardProps) {
  const dispatch = useAppDispatch()
  const isLiked = useAppSelector((state) => selectIsSongLiked(state, song.id))

  return (
    <article className="song-card">
      <div className="song-card-cover-wrapper">
        <img
          className="song-card-cover"
          src={song.album.cover_medium}
          alt={`Copertina dell'album ${song.album.title}`}
          loading="lazy"
        />
        <button
          type="button"
          className="play-button"
          aria-label={`Riproduci ${song.title}`}
          onClick={onPlay}
        >
          <LuPlay aria-hidden="true" fill="currentColor" />
        </button>
      </div>
      <h3 className="song-card-title">{song.title}</h3>
      <p className="song-card-artist">
        <Link to={`/artista/${encodeURIComponent(song.artist.name)}`} className="song-card-artist-link">
          {song.artist.name}
        </Link>
      </p>
      <button
        type="button"
        className={isLiked ? 'like-button like-button-active' : 'like-button'}
        aria-pressed={isLiked}
        aria-label={isLiked ? `Rimuovi ${song.title} dai preferiti` : `Aggiungi ${song.title} ai preferiti`}
        onClick={() => dispatch(toggleLikedSong(song))}
      >
        <LuHeart aria-hidden="true" fill={isLiked ? 'currentColor' : 'none'} />
      </button>
    </article>
  )
}

export default SongCard
