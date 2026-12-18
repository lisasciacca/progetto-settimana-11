import { useState } from 'react'
import { LuChevronsLeft, LuChevronsRight, LuSearch } from 'react-icons/lu'
import { Outlet } from 'react-router-dom'
import { useCardArrowNavigation } from '../../../hooks/useCardArrowNavigation'
import { loadIsSidebarCollapsed, saveIsSidebarCollapsed } from '../../../utils/sidebarPreference'
import Toast from '../../common/Toast'
import Logo from '../Logo'
import MobileBottomNav from '../MobileBottomNav'
import MobileTopActions from '../MobileTopActions'
import NavigationLinks from '../NavigationLinks'
import Player from '../../player/Player'
import SearchForm from '../SearchForm'
import styles from './Layout.module.css'

function Layout() {
  useCardArrowNavigation()
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(loadIsSidebarCollapsed)
  const [isSearchFocusRequested, setIsSearchFocusRequested] = useState(false)
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)

  const changeSidebarCollapsed = (shouldCollapse: boolean, shouldFocusSearch = false) => {
    setIsSidebarCollapsed(shouldCollapse)
    setIsSearchFocusRequested(shouldFocusSearch)
    saveIsSidebarCollapsed(shouldCollapse)
  }

  return (
    <div className={isSidebarCollapsed ? `${styles.appLayout} ${styles.appLayoutCollapsed}` : styles.appLayout}>
      <a href="#main-content" className={styles.skipLink}>
        Vai al contenuto
      </a>
      <header className={styles.mobileBar}>
        <Logo />
        <MobileTopActions />
        {isMobileSearchOpen && (
          <SearchForm
            shouldAutoFocus
            className={styles.mobileSearch}
            onSearch={() => setIsMobileSearchOpen(false)}
          />
        )}
      </header>
      <aside className={isSidebarCollapsed ? `${styles.sidebar} ${styles.sidebarCollapsed}` : styles.sidebar}>
        <div className={styles.sidebarTop}>
          <Logo isNameVisible={!isSidebarCollapsed} />
          <button
            type="button"
            className={styles.sidebarToggle}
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
            className={styles.sidebarSearchButton}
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
      <main id="main-content" tabIndex={-1} className={styles.mainContent}>
        <Outlet />
      </main>
      <Player />
      <Toast />
      <MobileBottomNav
        isSearchOpen={isMobileSearchOpen}
        onSearchToggle={() => setIsMobileSearchOpen((isOpen) => !isOpen)}
        onSearchClose={() => setIsMobileSearchOpen(false)}
      />
    </div>
  )
}

export default Layout
