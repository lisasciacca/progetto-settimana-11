import { LuMoon, LuSun } from 'react-icons/lu'
import { useExplicitFilter } from '../../../context/explicitFilterContext'
import { useTheme } from '../../../context/themeContext'
import styles from './MobileTopActions.module.css'

function MobileTopActions() {
  const { isExplicitHidden, toggleExplicitHidden } = useExplicitFilter()
  const { theme, toggleTheme } = useTheme()
  const explicitButtonText = isExplicitHidden ? 'Mostra espliciti' : 'Nascondi espliciti'
  const themeButtonText = theme === 'dark' ? 'Tema chiaro' : 'Tema scuro'

  return (
    <div className={styles.topActions}>
      <button
        type="button"
        className={styles.topActionButton}
        aria-label={explicitButtonText}
        title={explicitButtonText}
        onClick={toggleExplicitHidden}
      >
        {/* The same "E" as the badge on the cards, crossed out while explicit songs are hidden */}
        <span
          className={isExplicitHidden ? `${styles.explicitIcon} ${styles.explicitIconHidden}` : styles.explicitIcon}
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        className={styles.topActionButton}
        aria-label={themeButtonText}
        title={themeButtonText}
        onClick={toggleTheme}
      >
        {theme === 'dark' ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
      </button>
    </div>
  )
}

export default MobileTopActions
