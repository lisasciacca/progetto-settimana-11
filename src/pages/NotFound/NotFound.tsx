import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import sectionStyles from '../../styles/Section.module.css'

function NotFound() {
  useDocumentTitle('Pagina non trovata')

  return (
    <section>
      <p className="display-1 fw-bold" style={{ color: 'var(--color-accent)' }}>
        404
      </p>
      <h1 className={sectionStyles.pageTitle}>Pagina non trovata</h1>
      <p>La pagina che cerchi non esiste o è stata spostata.</p>
      <Link to="/" className="btn btn-outline-light">
        Torna alla home
      </Link>
    </section>
  )
}

export default NotFound
