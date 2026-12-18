import { NavLink, Outlet } from 'react-router-dom'
import SearchForm from './SearchForm'

function Layout() {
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
