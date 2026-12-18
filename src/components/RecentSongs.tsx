import { Col, Row } from 'react-bootstrap'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { playQueue } from '../store/playerSlice'
import SongCard from './SongCard'

function RecentSongs() {
  const dispatch = useAppDispatch()
  const recentSongs = useAppSelector((state) => state.recent.recentSongs)

  if (recentSongs.length === 0) {
    return null
  }

  return (
    <section className="song-section">
      <h2 className="section-title">Ascoltati di recente</h2>

      <Row xs={2} md={3} xl={4} className="g-3">
        {recentSongs.map((recentSong, recentSongIndex) => (
          <Col key={recentSong.id}>
            <SongCard
              song={recentSong}
              onPlay={() => dispatch(playQueue({ songs: recentSongs, startIndex: recentSongIndex }))}
            />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default RecentSongs
