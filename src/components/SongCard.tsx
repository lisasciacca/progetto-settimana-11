import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { LuCheck, LuHeart, LuListPlus, LuPause, LuPlay } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsSongLiked, toggleLikedSong } from '../store/likedSlice'
import { addSongToQueue, selectCurrentSong, togglePlayback } from '../store/playerSlice'
import type { Song } from '../types/music'
import CoverImage from './CoverImage'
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
  const [isJustAddedToQueue, setIsJustAddedToQueue] = useState(false)
  const addedMessageTimeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(addedMessageTimeoutRef.current), [])

  const handleAddToQueueClick = () => {
    dispatch(addSongToQueue(song))
    setIsJustAddedToQueue(true)
    window.clearTimeout(addedMessageTimeoutRef.current)
    addedMessageTimeoutRef.current = window.setTimeout(() => setIsJustAddedToQueue(false), 1500)
  }

  const handlePlayToggle = isCurrentSong ? () => dispatch(togglePlayback()) : onPlay

  // A click on the card background plays the song, while buttons and links keep their own action
  const handleCardClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('a, button')) {
      return
    }

    handlePlayToggle()
  }

  return (
    <article className="song-card song-card-playable" onClick={handleCardClick}>
      <div className="song-card-cover-wrapper">
        <CoverImage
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
          onClick={handlePlayToggle}
        >
          {isSongPlaying ? (
            <LuPause aria-hidden="true" fill="currentColor" />
          ) : (
            <LuPlay aria-hidden="true" fill="currentColor" className="play-button-icon" />
          )}
        </button>
        <button
          type="button"
          className={
            isJustAddedToQueue
              ? 'like-button queue-add-button like-button-active'
              : 'like-button queue-add-button'
          }
          aria-label={`Aggiungi ${song.title} alla coda`}
          onClick={handleAddToQueueClick}
        >
          {isJustAddedToQueue ? <LuCheck aria-hidden="true" /> : <LuListPlus aria-hidden="true" />}
        </button>
        <span className="visually-hidden" role="status">
          {isJustAddedToQueue ? `${song.title} aggiunto alla coda` : ''}
        </span>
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
      <h3 className="song-card-title">
        <Link to={`/album/${song.album.id}`} className="song-card-artist-link">
          {song.title}
        </Link>
      </h3>
      <p className="song-card-artist">
        {song.explicit_lyrics && <ExplicitBadge />}
        <Link to={`/artista/${song.artist.id}`} className="song-card-artist-link">
          {song.artist.name}
        </Link>
      </p>
    </article>
  )
}

export default SongCard
