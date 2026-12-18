import { Alert } from 'react-bootstrap'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { LuPlay } from 'react-icons/lu'
import { useParams } from 'react-router-dom'
import AlbumCard from '../../components/cards/AlbumCard'
import Carousel from '../../components/common/Carousel'
import SongRow from '../../components/cards/SongRow'
import { useAppDispatch } from '../../store/hooks'
import { useGetArtistAlbumsQuery, useGetArtistQuery, useGetArtistTopSongsQuery, topSongsPerArtist } from '../../store/deezerApi'
import { playQueue } from '../../store/playerSlice'
import type { Song } from '../../types/music'
import CoverImage from '../../components/common/CoverImage'
import sectionStyles from '../../styles/Section.module.css'
import buttonStyles from '../../styles/Buttons.module.css'
import styles from './ArtistPage.module.css'
import { useExplicitFilter } from '../../context/explicitFilterContext'
import HiddenSongsNotice from '../../components/common/HiddenSongsNotice'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import songRowStyles from '../../components/cards/SongRow/SongRow.module.css'

function ArtistPage() {
  const dispatch = useAppDispatch()
  const { artistId = '' } = useParams()
  const { data: artist, isLoading, isError } = useGetArtistQuery(artistId)
  const { data: topSongsWithoutArtist = [] } = useGetArtistTopSongsQuery(artistId)
  const { data: artistAlbums = [] } = useGetArtistAlbumsQuery(artistId)
  const { getVisibleSongs } = useExplicitFilter()

  useDocumentTitle(artist?.name)

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (isError || !artist) {
    return <Alert variant="danger">Artista non trovato o non disponibile. Riprova più tardi.</Alert>
  }

  const allTopSongs: Song[] = topSongsWithoutArtist.map((topSong) => ({ ...topSong, artist }))
  const topSongs = getVisibleSongs(allTopSongs).slice(0, topSongsPerArtist)

  return (
    <section>
      <header className={styles.artistBanner}>
        <CoverImage className={styles.artistBannerPicture} icon="person" src={artist.picture_xl} alt={`Foto di ${artist.name}`} />
        <div className={styles.artistBannerText}>
          <div className={styles.artistBannerHeading}>
            <h1 className={`${sectionStyles.pageTitle} ${styles.artistBannerTitle}`}>{artist.name}</h1>
            {topSongs.length > 0 && (
              <button
                type="button"
                className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonPrimary}`}
                onClick={() => dispatch(playQueue({ songs: topSongs, startIndex: 0 }))}
              >
                <LuPlay aria-hidden="true" fill="currentColor" />
                <span className={styles.artistPlayLabel}>Riproduci</span>
              </button>
            )}
          </div>
          <p className={styles.artistBannerDetails}>
            {artist.nb_fan.toLocaleString('it-IT')} fan · {artist.nb_album} album
          </p>
        </div>
      </header>

      <div className={styles.artistContent}>
        {allTopSongs.length > 0 && topSongs.length === 0 && <HiddenSongsNotice />}

        {topSongs.length > 0 && (
          <>
            <h3 className={sectionStyles.sectionTitle}>Brani popolari</h3>
            <ol className={songRowStyles.songRowList}>
              {topSongs.map((topSong, topSongIndex) => (
                <SongRow
                  key={topSong.id}
                  song={topSong}
                  songNumber={topSongIndex + 1}
                  onPlay={() => dispatch(playQueue({ songs: topSongs, startIndex: topSongIndex }))}
                />
              ))}
            </ol>
          </>
        )}

        {artistAlbums.length > 0 && (
          <section className={`${sectionStyles.songSection} ${styles.artistAlbums}`}>
            <h3 className={sectionStyles.sectionTitle}>Album</h3>
            <Carousel label="Album dell'artista">
              {artistAlbums.map((artistAlbum) => (
                <AlbumCard key={artistAlbum.id} albumWithArtist={{ album: artistAlbum, artist }} />
              ))}
            </Carousel>
          </section>
        )}
      </div>
    </section>
  )
}

export default ArtistPage
