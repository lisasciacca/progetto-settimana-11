import { LuPlay } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useGetArtistQuery, useLazyGetArtistTopSongsQuery, topSongsPerArtist } from '../../../store/deezerApi'
import { useAppDispatch } from '../../../store/hooks'
import { playQueue } from '../../../store/playerSlice'
import type { Song } from '../../../types/music'
import CoverImage from '../../common/CoverImage'
import buttonStyles from '../../../styles/Buttons.module.css'
import styles from './HeroSlide.module.css'

interface HeroSlideProps {
  artistId: string
  slideNumber: number
  slidesCount: number
  isActive: boolean
  shouldLoad: boolean
}

function HeroSlide({ artistId, slideNumber, slidesCount, isActive, shouldLoad }: HeroSlideProps) {
  const dispatch = useAppDispatch()
  const { data: artist } = useGetArtistQuery(artistId, { skip: !shouldLoad })
  const [loadTopSongs] = useLazyGetArtistTopSongsQuery()

  const slideClassName = isActive ? `${styles.heroSlide} ${styles.heroSlideActive}` : styles.heroSlide

  if (!artist) {
    return <div className={slideClassName} />
  }

  const handlePlayClick = async () => {
    try {
      const topSongsWithoutArtist = await loadTopSongs(artistId, true).unwrap()
      const topSongs: Song[] = topSongsWithoutArtist.slice(0, topSongsPerArtist).map((topSong) => ({ ...topSong, artist }))

      if (topSongs.length > 0) {
        dispatch(playQueue({ songs: topSongs, startIndex: 0 }))
      }
    } catch {
      // The artist page offers the same songs, so a failed request here is not blocking
    }
  }

  return (
    <div
      className={slideClassName}
      role="group"
      aria-roledescription="slide"
      aria-label={`${slideNumber} di ${slidesCount}`}
      inert={!isActive}
    >
      <CoverImage
        className={styles.heroPicture}
        icon="person"
        src={artist.picture_xl}
        alt={`Foto di ${artist.name}`}
      />
      <div className={styles.heroContent}>
        <p className={styles.heroLabel}>Consigliato da MusicHaze</p>
        <h2 className={styles.heroTitle}>{artist.name}</h2>
        <div className={styles.heroActions}>
          <button type="button" className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonPrimary}`} onClick={handlePlayClick}>
            <LuPlay aria-hidden="true" fill="currentColor" />
            Riproduci
          </button>
          <Link to={`/artista/${artist.id}`} className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonSecondary}`}>
            Vai all'artista
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeroSlide
