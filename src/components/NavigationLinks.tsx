import { Badge } from 'react-bootstrap'
import { LuHeart, LuHouse, LuMoon, LuSun } from 'react-icons/lu'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/themeContext'
import { useAppSelector } from '../store/hooks'
import { selectLikedSongsCount } from '../store/likedSlice'

interface NavigationLinksProps {
  isCollapsed: boolean
}

function NavigationLinks({ isCollapsed }: NavigationLinksProps) {
  const likedSongsCount = useAppSelector(selectLikedSongsCount)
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
        {likedSongsCount > 0 && (
          <Badge pill bg="" className="sidebar-badge">
            {likedSongsCount}
            <span className="visually-hidden"> brani preferiti</span>
          </Badge>
        )}
      </NavLink>
      <button
        type="button"
        className="sidebar-link sidebar-theme-button"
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
