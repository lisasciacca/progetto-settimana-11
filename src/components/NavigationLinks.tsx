import { Badge } from 'react-bootstrap'
import { LuHeart, LuHouse, LuListMusic, LuMoon, LuSun } from 'react-icons/lu'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/themeContext'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectLikedSongsCount } from '../store/likedSlice'
import { selectCurrentSong, selectUpcomingSongsCount, toggleQueuePanel } from '../store/playerSlice'
import { selectSavedAlbumsCount } from '../store/savedAlbumsSlice'

interface NavigationLinksProps {
  isCollapsed: boolean
}

function NavigationLinks({ isCollapsed }: NavigationLinksProps) {
  const dispatch = useAppDispatch()
  const likedSongsCount = useAppSelector(selectLikedSongsCount)
  const savedAlbumsCount = useAppSelector(selectSavedAlbumsCount)
  const favoritesCount = likedSongsCount + savedAlbumsCount
  const upcomingSongsCount = useAppSelector(selectUpcomingSongsCount)
  const isQueueOpen = useAppSelector((state) => state.player.isQueueOpen)
  const hasCurrentSong = useAppSelector(selectCurrentSong) !== null
  const { theme, toggleTheme } = useTheme()
  const themeButtonText = theme === 'dark' ? 'Tema chiaro' : 'Tema scuro'

  return (
    <nav className="sidebar-nav">
      <NavLink to="/" end className="sidebar-link" title={isCollapsed ? 'Home' : undefined}>
        <span className="sidebar-link-label">
          <LuHouse aria-hidden="true" />
          <span className="sidebar-link-text">Home</span>
        </span>
      </NavLink>
      <NavLink to="/preferiti" className="sidebar-link" title={isCollapsed ? 'Preferiti' : undefined}>
        <span className="sidebar-link-label">
          <LuHeart aria-hidden="true" />
          <span className="sidebar-link-text">Preferiti</span>
        </span>
        {favoritesCount > 0 && (
          <Badge pill bg="" className="sidebar-badge">
            {favoritesCount}
            <span className="visually-hidden"> tra brani e album preferiti</span>
          </Badge>
        )}
      </NavLink>
      <button
        type="button"
        className={isQueueOpen ? 'sidebar-link sidebar-button active' : 'sidebar-link sidebar-button'}
        title={hasCurrentSong ? (isCollapsed ? 'Coda' : undefined) : 'Nessun brano in coda'}
        disabled={!hasCurrentSong}
        aria-expanded={isQueueOpen}
        aria-controls="queue-panel"
        onClick={() => dispatch(toggleQueuePanel())}
      >
        <span className="sidebar-link-label">
          <LuListMusic aria-hidden="true" />
          <span className="sidebar-link-text">Coda</span>
        </span>
        {upcomingSongsCount > 0 && (
          <Badge pill bg="" className="sidebar-badge">
            {upcomingSongsCount}
            <span className="visually-hidden"> brani in coda</span>
          </Badge>
        )}
      </button>
      <button
        type="button"
        className="sidebar-link sidebar-button"
        title={isCollapsed ? themeButtonText : undefined}
        onClick={toggleTheme}
      >
        <span className="sidebar-link-label">
          {theme === 'dark' ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
          <span className="sidebar-link-text">{themeButtonText}</span>
        </span>
      </button>
    </nav>
  )
}

export default NavigationLinks
