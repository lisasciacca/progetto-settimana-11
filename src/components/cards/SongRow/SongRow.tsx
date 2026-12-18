import type { MouseEvent } from 'react'
import { LuCheck, LuHeart, LuListPlus, LuPause, LuPlay } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAddSongToQueue } from '../../../hooks/useAddSongToQueue'
import { useToggleLikedSong } from '../../../hooks/useToggleLikedSong'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectCurrentSong, togglePlayback } from '../../../store/playerSlice'
import type { Song } from '../../../types/music'
import { formatTrackTime } from '../../../utils/formatDuration'
import ExplicitBadge from '../../common/ExplicitBadge'
import ScrollingText from '../../common/ScrollingText'
import SongRowMenu from '../SongRowMenu'
import cardStyles from '../../../styles/Card.module.css'
import styles from './SongRow.module.css'

interface SongRowProps {
  song: Song
  songNumber: number
  onPlay: () => void
}

function SongRow({ song, songNumber, onPlay }: SongRowProps) {
  const dispatch = useAppDispatch()
  const { isLiked, handleLikeClick } = useToggleLikedSong(song)
  const currentSong = useAppSelector(selectCurrentSong)
  const isPlayerPlaying = useAppSelector((state) => state.player.isPlaying)
  const isCurrentSong = currentSong?.id === song.id
  const isSongPlaying = isCurrentSong && isPlayerPlaying
  const { isJustAddedToQueue, handleAddToQueueClick } = useAddSongToQueue(song)

  const handlePlayToggle = () => {
    if (isCurrentSong) {
      dispatch(togglePlayback())
    } else {
      onPlay()
    }
  }

  // A click on the row background plays the song, while buttons and links keep their own action
  const handleRowClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('a, button')) {
      return
    }

    handlePlayToggle()
  }

  return (
    <li className={isCurrentSong ? `${styles.songRow} ${styles.songRowCurrent}` : styles.songRow} onClick={handleRowClick}>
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
          onClick={handlePlayToggle}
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
          <ScrollingText scrollKey={song.id}>
            {song.explicit_lyrics && <ExplicitBadge />}
            {song.title}
          </ScrollingText>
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

      <button
        type="button"
        className={isLiked ? `${styles.songRowAction} ${styles.songRowActionActive}` : styles.songRowAction}
        aria-pressed={isLiked}
        aria-label={isLiked ? `Rimuovi ${song.title} dai preferiti` : `Aggiungi ${song.title} ai preferiti`}
        onClick={handleLikeClick}
      >
        <LuHeart aria-hidden="true" fill={isLiked ? 'currentColor' : 'none'} />
      </button>

      <span className={styles.songRowDuration}>{formatTrackTime(song.duration)}</span>

      {/* On phones the queue and favorites buttons move into this menu */}
      <div className={styles.songRowMenuWrapper}>
        <SongRowMenu
          songTitle={song.title}
          isLiked={isLiked}
          onAddToQueue={handleAddToQueueClick}
          onToggleLiked={handleLikeClick}
        />
      </div>
    </li>
  )
}

export default SongRow
