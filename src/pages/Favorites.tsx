import { LuPlay, LuTrash2 } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import AlbumCard from '../components/AlbumCard'
import SongCard from '../components/SongCard'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  clearLikedSongs,
  selectLikedSongs,
  selectLikedSongsCount,
  selectLikedSongsTotalDuration,
} from '../store/likedSlice'
import { playQueue } from '../store/playerSlice'
import { selectSavedAlbums } from '../store/savedAlbumsSlice'
import { formatTotalDuration } from '../utils/formatDuration'

function Favorites() {
  const dispatch = useAppDispatch()
  const likedSongs = useAppSelector(selectLikedSongs)
  const likedSongsCount = useAppSelector(selectLikedSongsCount)
  const likedSongsTotalDuration = useAppSelector(selectLikedSongsTotalDuration)
  const savedAlbums = useAppSelector(selectSavedAlbums)

  return (
    <section>
      <h2 className="page-title">I tuoi preferiti</h2>

      {likedSongsCount === 0 && savedAlbums.length === 0 ? (
        <p>
          Nessun brano o album tra i preferiti: tocca il cuore su un brano o su un album per salvarlo.{' '}
          <Link to="/">Torna alla home</Link>
        </p>
      ) : (
        <>
          {likedSongsCount > 0 && (
            <>
              <div className="favorites-summary">
                <p className="favorites-summary-text">
                  {likedSongsCount} {likedSongsCount === 1 ? 'brano' : 'brani'} ·{' '}
                  {formatTotalDuration(likedSongsTotalDuration)}
                </p>
                <button
                  type="button"
                  className="action-button action-button-primary"
                  onClick={() => dispatch(playQueue({ songs: likedSongs, startIndex: 0 }))}
                >
                  <LuPlay aria-hidden="true" fill="currentColor" />
                  Riproduci tutti
                </button>
                <button
                  type="button"
                  className="action-button action-button-secondary"
                  onClick={() => dispatch(clearLikedSongs())}
                >
                  <LuTrash2 aria-hidden="true" />
                  Svuota
                </button>
              </div>

              <ul className="song-grid">
                {likedSongs.map((likedSong, likedSongIndex) => (
                  <li key={likedSong.id}>
                    <SongCard
                      song={likedSong}
                      onPlay={() => dispatch(playQueue({ songs: likedSongs, startIndex: likedSongIndex }))}
                    />
                  </li>
                ))}
              </ul>
            </>
          )}

          {savedAlbums.length > 0 && (
            <>
              <h3 className="section-title favorites-albums-title">Album salvati</h3>
              <ul className="song-grid">
                {savedAlbums.map((savedAlbum) => (
                  <li key={savedAlbum.album.id}>
                    <AlbumCard albumWithArtist={savedAlbum} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </section>
  )
}

export default Favorites
