import { LuHeart, LuPause, LuPlay } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsSongLiked, toggleLikedSong } from '../store/likedSlice'
import { selectCurrentSong, togglePlayback } from '../store/playerSlice'
import type { Song } from '../types/music'
import { formatTrackTime } from '../utils/formatDuration'
import ExplicitBadge from './ExplicitBadge'

interface SongRowProps {
  song: Song
  songNumber: number
  onPlay: () => void
}

function SongRow({ song, songNumber, onPlay }: SongRowProps) {
  const dispatch = useAppDispatch()
  const isLiked = useAppSelector((state) => selectIsSongLiked(state, song.id))
  const currentSong = useAppSelector(selectCurrentSong)
  const isPlayerPlaying = useAppSelector((state) => state.player.isPlaying)
  const isCurrentSong = currentSong?.id === song.id
  const isSongPlaying = isCurrentSong && isPlayerPlaying

  return (
    <li className={isCurrentSong ? 'song-row song-row-current' : 'song-row'}>
      <div className="song-row-index">
        <span className="song-row-index-content" aria-hidden="true">
          {isSongPlaying ? (
            <span className="song-row-bars">
              <span className="playing-bar" />
              <span className="playing-bar" />
              <span className="playing-bar" />
            </span>
          ) : (
            songNumber
          )}
        </span>
        <button
          type="button"
          className="song-row-play"
          aria-label={isSongPlaying ? `Metti in pausa ${song.title}` : `Riproduci ${song.title}`}
          onClick={isCurrentSong ? () => dispatch(togglePlayback()) : onPlay}
        >
          {isSongPlaying ? (
            <LuPause aria-hidden="true" fill="currentColor" />
          ) : (
            <LuPlay aria-hidden="true" fill="currentColor" />
          )}
        </button>
      </div>

      <div className="song-row-text">
        <p className="song-row-title">
          {song.explicit_lyrics && <ExplicitBadge />}
          {song.title}
        </p>
        <p className="song-row-artist">
          <Link to={`/artista/${encodeURIComponent(song.artist.name)}`} className="song-card-artist-link">
            {song.artist.name}
          </Link>
        </p>
      </div>

      <button
        type="button"
        className={isLiked ? 'song-row-like song-row-like-active' : 'song-row-like'}
        aria-pressed={isLiked}
        aria-label={isLiked ? `Rimuovi ${song.title} dai preferiti` : `Aggiungi ${song.title} ai preferiti`}
        onClick={() => dispatch(toggleLikedSong(song))}
      >
        <LuHeart aria-hidden="true" fill={isLiked ? 'currentColor' : 'none'} />
      </button>

      <span className="song-row-duration">{formatTrackTime(song.duration)}</span>
    </li>
  )
}

export default SongRow
