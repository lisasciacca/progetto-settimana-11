import { LuHeart, LuPause, LuPlay } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsSongLiked, toggleLikedSong } from '../store/likedSlice'
import { selectCurrentSong, togglePlayback } from '../store/playerSlice'
import type { Song } from '../types/music'
import ExplicitBadge from './ExplicitBadge'

interface SongCardProps {
  song: Song
  onPlay: () => void
}

function SongCard({ song, onPlay }: SongCardProps) {
  const dispatch = useAppDispatch()
  const isLiked = useAppSelector((state) => selectIsSongLiked(state, song.id))
  const currentSong = useAppSelector(selectCurrentSong)
  const isPlayerPlaying = useAppSelector((state) => state.player.isPlaying)
  const isCurrentSong = currentSong?.id === song.id
  const isSongPlaying = isCurrentSong && isPlayerPlaying

  return (
    <article className="song-card">
      <div className="song-card-cover-wrapper">
        <img
          className="song-card-cover"
          src={song.album.cover_medium}
          alt={`Copertina dell'album ${song.album.title}`}
          loading="lazy"
        />
        {isSongPlaying && (
          <div className="playing-bars" aria-hidden="true">
            <span className="playing-bar" />
            <span className="playing-bar" />
            <span className="playing-bar" />
          </div>
        )}
        <button
          type="button"
          className={isCurrentSong ? 'play-button play-button-visible' : 'play-button'}
          aria-label={isSongPlaying ? `Metti in pausa ${song.title}` : `Riproduci ${song.title}`}
          onClick={isCurrentSong ? () => dispatch(togglePlayback()) : onPlay}
        >
          {isSongPlaying ? (
            <LuPause aria-hidden="true" fill="currentColor" />
          ) : (
            <LuPlay aria-hidden="true" fill="currentColor" className="play-button-icon" />
          )}
        </button>
        <button
          type="button"
          className={isLiked ? 'like-button like-button-active' : 'like-button'}
          aria-pressed={isLiked}
          aria-label={isLiked ? `Rimuovi ${song.title} dai preferiti` : `Aggiungi ${song.title} ai preferiti`}
          onClick={() => dispatch(toggleLikedSong(song))}
        >
          <LuHeart aria-hidden="true" fill={isLiked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <h3 className="song-card-title">{song.title}</h3>
      <p className="song-card-artist">
        {song.explicit_lyrics && <ExplicitBadge />}
        <Link to={`/artista/${encodeURIComponent(song.artist.name)}`} className="song-card-artist-link">
          {song.artist.name}
        </Link>
      </p>
    </article>
  )
}

export default SongCard
