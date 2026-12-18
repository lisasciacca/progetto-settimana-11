import { Badge } from 'react-bootstrap'
import { NavLink, Outlet } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import { selectLikedSongsCount } from '../store/likedSlice'
import SearchForm from './SearchForm'

function Layout() {
  const likedSongsCount = useAppSelector(selectLikedSongsCount)

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <p className="sidebar-title">Musica</p>
        <SearchForm />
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
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
