import { Alert, Spinner } from 'react-bootstrap'
import { LuPlay } from 'react-icons/lu'
import { useParams } from 'react-router-dom'
import AlbumCard from '../components/AlbumCard'
import Carousel from '../components/Carousel'
import SongRow from '../components/SongRow'
import { useAppDispatch } from '../store/hooks'
import { useGetArtistAlbumsQuery, useGetArtistQuery, useGetArtistTopSongsQuery } from '../store/deezerApi'
import { playQueue } from '../store/playerSlice'
import type { Song } from '../types/music'
import CoverImage from '../components/CoverImage'

function ArtistPage() {
  const dispatch = useAppDispatch()
  const { artistId = '' } = useParams()
  const { data: artist, isLoading, isError } = useGetArtistQuery(artistId)
  const { data: topSongsWithoutArtist = [] } = useGetArtistTopSongsQuery(artistId)
  const { data: artistAlbums = [] } = useGetArtistAlbumsQuery(artistId)

  if (isLoading) {
    return <Spinner animation="border" role="status" />
  }

  if (isError || !artist) {
    return <Alert variant="danger">Artista non trovato o non disponibile. Riprova più tardi.</Alert>
  }

  const topSongs: Song[] = topSongsWithoutArtist.map((topSong) => ({ ...topSong, artist }))

  return (
    <section>
      <header className="artist-banner">
        <CoverImage className="artist-banner-picture" icon="person" src={artist.picture_xl} alt={`Foto di ${artist.name}`} />
        <div className="artist-banner-text">
          <div className="artist-banner-heading">
            <h2 className="page-title artist-banner-title">{artist.name}</h2>
            {topSongs.length > 0 && (
              <button
                type="button"
                className="action-button action-button-primary"
                onClick={() => dispatch(playQueue({ songs: topSongs, startIndex: 0 }))}
              >
                <LuPlay aria-hidden="true" fill="currentColor" />
                Riproduci
              </button>
            )}
          </div>
          <p className="artist-banner-details">
            {artist.nb_fan.toLocaleString('it-IT')} fan · {artist.nb_album} album
          </p>
        </div>
      </header>

      <div className="artist-content">
        {topSongs.length > 0 && (
          <>
            <h3 className="section-title">Brani popolari</h3>
            <ol className="song-row-list">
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
          <section className="song-section artist-albums">
            <h3 className="section-title">Album</h3>
            <Carousel label="Album dell'artista">
              {artistAlbums.map((artistAlbum) => (
                <li key={artistAlbum.id} className="carousel-item-card">
                  <AlbumCard albumWithArtist={{ album: artistAlbum, artist }} />
                </li>
              ))}
            </Carousel>
          </section>
        )}
      </div>
    </section>
  )
}

export default ArtistPage
