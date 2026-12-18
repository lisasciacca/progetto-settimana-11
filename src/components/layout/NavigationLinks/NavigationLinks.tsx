import { Badge } from 'react-bootstrap'
import { LuEyeOff, LuHeart, LuHouse, LuListMusic, LuMoon, LuSun } from 'react-icons/lu'
import { NavLink } from 'react-router-dom'
import { useExplicitFilter } from '../../../context/explicitFilterContext'
import { useTheme } from '../../../context/themeContext'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectLikedSongsCount } from '../../../store/likedSlice'
import { selectCurrentSong, selectUpcomingSongsCount, toggleQueuePanel } from '../../../store/playerSlice'
import { selectSavedAlbumsCount } from '../../../store/savedAlbumsSlice'
import styles from './NavigationLinks.module.css'

interface NavigationLinksProps {
  isCollapsed: boolean
  isHorizontal?: boolean
}

function NavigationLinks({ isCollapsed, isHorizontal = false }: NavigationLinksProps) {
  const dispatch = useAppDispatch()
  const likedSongsCount = useAppSelector(selectLikedSongsCount)
  const savedAlbumsCount = useAppSelector(selectSavedAlbumsCount)
  const favoritesCount = likedSongsCount + savedAlbumsCount
  const upcomingSongsCount = useAppSelector(selectUpcomingSongsCount)
  const isQueueOpen = useAppSelector((state) => state.player.isQueueOpen)
  const hasCurrentSong = useAppSelector(selectCurrentSong) !== null
  const { isExplicitHidden, toggleExplicitHidden } = useExplicitFilter()
  const { theme, toggleTheme } = useTheme()
  const themeButtonText = theme === 'dark' ? 'Tema chiaro' : 'Tema scuro'

  return (
    <nav
      className={[
        styles.sidebarNav,
        isCollapsed && styles.navCollapsed,
        isHorizontal && styles.navHorizontal,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <NavLink to="/" end className={styles.sidebarLink} title={isCollapsed ? 'Home' : undefined}>
        <span className={styles.sidebarLinkLabel}>
          <LuHouse aria-hidden="true" />
          <span className={styles.sidebarLinkText}>Home</span>
        </span>
      </NavLink>
      <NavLink to="/preferiti" className={styles.sidebarLink} title={isCollapsed ? 'Preferiti' : undefined}>
        <span className={styles.sidebarLinkLabel}>
          <LuHeart aria-hidden="true" />
          <span className={styles.sidebarLinkText}>Preferiti</span>
        </span>
        {favoritesCount > 0 && (
          <Badge pill bg="" className={styles.sidebarBadge}>
            {favoritesCount}
            <span className="visually-hidden"> tra brani e album preferiti</span>
          </Badge>
        )}
      </NavLink>
      <button
        type="button"
        className={isQueueOpen ? `${styles.sidebarLink} ${styles.sidebarButton} active` : `${styles.sidebarLink} ${styles.sidebarButton}`}
        title={hasCurrentSong ? (isCollapsed ? 'Coda' : undefined) : 'Nessun brano in coda'}
        disabled={!hasCurrentSong}
        aria-expanded={isQueueOpen}
        aria-controls="queue-panel"
        onClick={() => dispatch(toggleQueuePanel())}
      >
        <span className={styles.sidebarLinkLabel}>
          <LuListMusic aria-hidden="true" />
          <span className={styles.sidebarLinkText}>Coda</span>
        </span>
        {upcomingSongsCount > 0 && (
          <Badge pill bg="" className={styles.sidebarBadge}>
            {upcomingSongsCount}
            <span className="visually-hidden"> brani in coda</span>
          </Badge>
        )}
      </button>
      <button
        type="button"
        className={
          isExplicitHidden
            ? `${styles.sidebarLink} ${styles.sidebarButton} active`
            : `${styles.sidebarLink} ${styles.sidebarButton}`
        }
        title={isCollapsed ? 'Nascondi espliciti' : undefined}
        aria-pressed={isExplicitHidden}
        onClick={toggleExplicitHidden}
      >
        <span className={styles.sidebarLinkLabel}>
          <LuEyeOff aria-hidden="true" />
          <span className={styles.sidebarLinkText}>Nascondi espliciti</span>
        </span>
      </button>
      <button
        type="button"
        className={`${styles.sidebarLink} ${styles.sidebarButton}`}
        title={isCollapsed ? themeButtonText : undefined}
        onClick={toggleTheme}
      >
        <span className={styles.sidebarLinkLabel}>
          {theme === 'dark' ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
          <span className={styles.sidebarLinkText}>{themeButtonText}</span>
        </span>
      </button>
    </nav>
  )
}

export default NavigationLinks
