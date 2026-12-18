import { useState } from 'react'
import { LuChevronsLeft, LuChevronsRight, LuSearch } from 'react-icons/lu'
import { Outlet } from 'react-router-dom'
import { loadIsSidebarCollapsed, saveIsSidebarCollapsed } from '../utils/sidebarPreference'
import Logo from './Logo'
import NavigationLinks from './NavigationLinks'
import Player from './Player'
import SearchForm from './SearchForm'

function Layout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(loadIsSidebarCollapsed)
  const [isSearchFocusRequested, setIsSearchFocusRequested] = useState(false)

  const changeSidebarCollapsed = (shouldCollapse: boolean, shouldFocusSearch = false) => {
    setIsSidebarCollapsed(shouldCollapse)
    setIsSearchFocusRequested(shouldFocusSearch)
    saveIsSidebarCollapsed(shouldCollapse)
  }

  return (
    <div className={isSidebarCollapsed ? 'app-layout app-layout-collapsed' : 'app-layout'}>
      <header className="mobile-bar">
        <Logo />
        <NavigationLinks isCollapsed={false} />
        <SearchForm />
      </header>
      <aside className={isSidebarCollapsed ? 'sidebar sidebar-collapsed' : 'sidebar'}>
        <div className="sidebar-top">
          <Logo isNameVisible={!isSidebarCollapsed} />
          <button
            type="button"
            className="sidebar-toggle"
            aria-label={isSidebarCollapsed ? 'Espandi la barra laterale' : 'Riduci la barra laterale'}
            aria-expanded={!isSidebarCollapsed}
            title={isSidebarCollapsed ? 'Espandi la barra laterale' : 'Riduci la barra laterale'}
            onClick={() => changeSidebarCollapsed(!isSidebarCollapsed)}
          >
            {isSidebarCollapsed ? (
              <LuChevronsRight aria-hidden="true" />
            ) : (
              <LuChevronsLeft aria-hidden="true" />
            )}
          </button>
        </div>
        {isSidebarCollapsed ? (
          <button
            type="button"
            className="sidebar-search-button"
            aria-label="Cerca brani o artisti"
            title="Cerca brani o artisti"
            onClick={() => changeSidebarCollapsed(false, true)}
          >
            <LuSearch aria-hidden="true" />
          </button>
        ) : (
          <SearchForm shouldAutoFocus={isSearchFocusRequested} />
        )}
        <NavigationLinks isCollapsed={isSidebarCollapsed} />
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
      <Player />
    </div>
  )
}

export default Layout
