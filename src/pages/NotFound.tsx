import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div>
      <h2 className="page-title">Pagina non trovata</h2>
      <Link to="/">Torna alla home</Link>
    </div>
  )
}

export default NotFound
