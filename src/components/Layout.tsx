import { Outlet } from 'react-router-dom'
import NavigationLinks from './NavigationLinks'
import SearchForm from './SearchForm'

function Layout() {
  return (
    <div className="app-layout">
      <header className="mobile-bar">
        <NavigationLinks />
        <SearchForm />
      </header>
      <aside className="sidebar">
        <p className="sidebar-title">Musica</p>
        <SearchForm />
        <NavigationLinks />
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
