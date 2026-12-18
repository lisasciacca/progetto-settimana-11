import { Badge } from 'react-bootstrap'
import { LuHeart, LuHouse } from 'react-icons/lu'
import { NavLink } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import { selectLikedSongsCount } from '../store/likedSlice'

interface NavigationLinksProps {
  isCollapsed: boolean
}

function NavigationLinks({ isCollapsed }: NavigationLinksProps) {
  const likedSongsCount = useAppSelector(selectLikedSongsCount)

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
    </nav>
  )
}

export default NavigationLinks
