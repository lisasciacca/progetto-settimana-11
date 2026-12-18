import { Col, Row } from 'react-bootstrap'
import { LuPlay, LuTrash2 } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import SongCard from '../components/SongCard'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  clearLikedSongs,
  selectLikedSongs,
  selectLikedSongsCount,
  selectLikedSongsTotalDuration,
} from '../store/likedSlice'
import { playQueue } from '../store/playerSlice'
import { formatTotalDuration } from '../utils/formatDuration'

function Favorites() {
  const dispatch = useAppDispatch()
  const likedSongs = useAppSelector(selectLikedSongs)
  const likedSongsCount = useAppSelector(selectLikedSongsCount)
  const likedSongsTotalDuration = useAppSelector(selectLikedSongsTotalDuration)

  return (
    <section>
      <h2 className="page-title">I tuoi preferiti</h2>

      {likedSongsCount === 0 ? (
        <p>
          Nessun brano tra i preferiti: tocca il cuore su un brano per salvarlo.{' '}
          <Link to="/">Torna alla home</Link>
        </p>
      ) : (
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

          <Row xs={2} md={3} xl={4} className="g-3">
            {likedSongs.map((likedSong, likedSongIndex) => (
              <Col key={likedSong.id}>
                <SongCard
                  song={likedSong}
                  onPlay={() => dispatch(playQueue({ songs: likedSongs, startIndex: likedSongIndex }))}
                />
              </Col>
            ))}
          </Row>
        </>
      )}
    </section>
  )
}

export default Favorites
