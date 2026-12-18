import { useAppSelector } from '../../../store/hooks'
import type { AlbumWithArtist } from '../../../types/music'
import AlbumCard from '../../cards/AlbumCard'
import Carousel from '../../common/Carousel'
import sectionStyles from '../../../styles/Section.module.css'

const albumsToShow = 12

function PopularAlbums() {
  const songsByGenre = useAppSelector((state) => state.home.songsByGenre)

  // Each album gets the rank of its most popular song, so the albums can be sorted by popularity
  const highestRankByAlbumId = new Map<number, number>()
  const albumsById = new Map<number, AlbumWithArtist>()

  for (const genreState of Object.values(songsByGenre)) {
    for (const song of genreState.songs) {
      albumsById.set(song.album.id, { album: song.album, artist: song.artist })
      highestRankByAlbumId.set(
        song.album.id,
        Math.max(highestRankByAlbumId.get(song.album.id) ?? 0, song.rank),
      )
    }
  }

  const popularAlbums = [...albumsById.values()]
    .sort(
      (firstAlbum, secondAlbum) =>
        (highestRankByAlbumId.get(secondAlbum.album.id) ?? 0) -
        (highestRankByAlbumId.get(firstAlbum.album.id) ?? 0),
    )
    .slice(0, albumsToShow)

  if (popularAlbums.length === 0) {
    return null
  }

  return (
    <section className={sectionStyles.songSection}>
      <h2 className={sectionStyles.sectionTitle}>Album popolari</h2>

      <Carousel label="Album popolari">
        {popularAlbums.map((popularAlbum) => (
          <AlbumCard key={popularAlbum.album.id} albumWithArtist={popularAlbum} />
        ))}
      </Carousel>
    </section>
  )
}

export default PopularAlbums
