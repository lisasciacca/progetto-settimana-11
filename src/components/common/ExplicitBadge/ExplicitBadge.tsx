import styles from './ExplicitBadge.module.css'

function ExplicitBadge() {
  return (
    <>
      <span className={styles.explicitBadge} aria-hidden="true">
        E
      </span>
      <span className="visually-hidden">Contenuto esplicito. </span>
    </>
  )
}

export default ExplicitBadge
