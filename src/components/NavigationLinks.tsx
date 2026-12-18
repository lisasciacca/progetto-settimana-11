import { Badge } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import { selectLikedSongsCount } from '../store/likedSlice'

function NavigationLinks() {
  const likedSongsCount = useAppSelector(selectLikedSongsCount)

  return (
    <nav className="sidebar-nav">
      <NavLink to="/" end className="sidebar-link">
        Home
      </NavLink>
      <NavLink to="/preferiti" className="sidebar-link">
        Preferiti
        {likedSongsCount > 0 && (
          <Badge pill className="sidebar-badge">
            {likedSongsCount}
            <span className="visually-hidden"> brani preferiti</span>
          </Badge>
        )}
      </NavLink>
    </nav>
  )
}

export default NavigationLinks
