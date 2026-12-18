import { LuCheck, LuHeart, LuListPlus, LuPause, LuPlay } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAddSongToQueue } from '../../../hooks/useAddSongToQueue'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectIsSongLiked, toggleLikedSong } from '../../../store/likedSlice'
import { selectCurrentSong, togglePlayback } from '../../../store/playerSlice'
import type { Song } from '../../../types/music'
import { formatTrackTime } from '../../../utils/formatDuration'
import ExplicitBadge from '../../common/ExplicitBadge'
import cardStyles from '../../../styles/Card.module.css'
import styles from './SongRow.module.css'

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
  const { isJustAddedToQueue, handleAddToQueueClick } = useAddSongToQueue(song)

  return (
    <li className={isCurrentSong ? `${styles.songRow} ${styles.songRowCurrent}` : styles.songRow}>
      <div className={styles.songRowIndex}>
        <span className={styles.songRowIndexContent} aria-hidden="true">
          {isSongPlaying ? (
            <span className={styles.songRowBars}>
              <span className={cardStyles.playingBar} />
              <span className={cardStyles.playingBar} />
              <span className={cardStyles.playingBar} />
            </span>
          ) : (
            songNumber
          )}
        </span>
        <button
          type="button"
          className={styles.songRowPlay}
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

      <div className={styles.songRowText}>
        <p className={styles.songRowTitle}>
          {song.explicit_lyrics && <ExplicitBadge />}
          {song.title}
        </p>
        <p className={styles.songRowArtist}>
          <Link to={`/artista/${song.artist.id}`} className={cardStyles.songCardArtistLink}>
            {song.artist.name}
          </Link>
        </p>
      </div>

      <button
        type="button"
        className={isJustAddedToQueue ? `${styles.songRowAction} ${styles.songRowActionActive}` : styles.songRowAction}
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
        className={isLiked ? `${styles.songRowAction} ${styles.songRowActionActive}` : styles.songRowAction}
        aria-pressed={isLiked}
        aria-label={isLiked ? `Rimuovi ${song.title} dai preferiti` : `Aggiungi ${song.title} ai preferiti`}
        onClick={() => dispatch(toggleLikedSong(song))}
      >
        <LuHeart aria-hidden="true" fill={isLiked ? 'currentColor' : 'none'} />
      </button>

      <span className={styles.songRowDuration}>{formatTrackTime(song.duration)}</span>
    </li>
  )
}

export default SongRow
