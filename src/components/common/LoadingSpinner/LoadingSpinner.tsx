import { Spinner } from 'react-bootstrap'
import styles from './LoadingSpinner.module.css'

// The loading spinner of the site: centered and in the accent color
function LoadingSpinner() {
  return (
    <div className={styles.loadingSpinner}>
      <Spinner animation="border" role="status" className={styles.loadingSpinnerCircle}>
        <span className="visually-hidden">Caricamento in corso…</span>
      </Spinner>
    </div>
  )
}

export default LoadingSpinner
