import { useParams } from 'react-router-dom'

function ArtistPage() {
  const { artistName } = useParams()

  return <h2 className="page-title">{artistName}</h2>
}

export default ArtistPage
