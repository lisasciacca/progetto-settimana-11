import { Link } from 'react-router-dom'
import type { Artist } from '../../../types/music'
import CoverImage from '../../common/CoverImage'
import ScrollingText from '../../common/ScrollingText'
import styles from './ArtistCard.module.css'
import cardStyles from '../../../styles/Card.module.css'

interface ArtistCardProps {
  artist: Artist
}

function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link to={`/artista/${artist.id}`} className={`${styles.artistCard} ${cardStyles.cardEnter}`} data-navigable-card>
      <CoverImage
        className={styles.artistCardPicture}
        icon="person"
        src={artist.picture_medium}
        alt={`Foto di ${artist.name}`}
        loading="lazy"
      />
      <h3 className={`${cardStyles.songCardTitle} ${styles.artistCardTitle}`}>
        <ScrollingText scrollKey={artist.id} playOnHover>{artist.name}</ScrollingText>
      </h3>
      <p className={cardStyles.songCardArtist}>Artista</p>
    </Link>
  )
}

export default ArtistCard
