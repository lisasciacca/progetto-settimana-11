import { Outlet } from 'react-router-dom'
import Logo from './Logo'
import NavigationLinks from './NavigationLinks'
import Player from './Player'
import SearchForm from './SearchForm'

function Layout() {
  return (
    <div className="app-layout">
      <header className="mobile-bar">
        <Logo />
        <NavigationLinks />
        <SearchForm />
      </header>
      <aside className="sidebar">
        <Logo />
        <SearchForm />
        <NavigationLinks />
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
      <Player />
    </div>
  )
}

export default Layout
