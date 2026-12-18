import type { ReactNode } from 'react'
import { LuHeart, LuHouse, LuListMusic, LuSearch } from 'react-icons/lu'
import { NavLink } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectLikedSongsCount } from '../../../store/likedSlice'
import { selectCurrentSong, selectUpcomingSongsCount, toggleQueuePanel } from '../../../store/playerSlice'
import { selectSavedAlbumsCount } from '../../../store/savedAlbumsSlice'
import styles from './MobileBottomNav.module.css'

interface MobileBottomNavProps {
  isSearchOpen: boolean
  onSearchToggle: () => void
  onSearchClose: () => void
}

interface NavigationIconProps {
  icon: ReactNode
  count?: number
  countDescription?: string
}

function NavigationIcon({ icon, count = 0, countDescription = '' }: NavigationIconProps) {
  return (
    <span className={styles.bottomNavIcon}>
      {icon}
      {count > 0 && (
        <span className={styles.bottomNavBadge}>
          {count}
          <span className="visually-hidden"> {countDescription}</span>
        </span>
      )}
    </span>
  )
}

function MobileBottomNav({ isSearchOpen, onSearchToggle, onSearchClose }: MobileBottomNavProps) {
  const dispatch = useAppDispatch()
  const favoritesCount = useAppSelector(selectLikedSongsCount) + useAppSelector(selectSavedAlbumsCount)
  const upcomingSongsCount = useAppSelector(selectUpcomingSongsCount)
  const isQueueOpen = useAppSelector((state) => state.player.isQueueOpen)
  const hasCurrentSong = useAppSelector(selectCurrentSong) !== null

  return (
    <nav className={styles.bottomNav} aria-label="Navigazione principale">
      <NavLink to="/" end className={styles.bottomNavItem} onClick={onSearchClose}>
        <NavigationIcon icon={<LuHouse aria-hidden="true" />} />
        Home
      </NavLink>
      <button
        type="button"
        className={isSearchOpen ? `${styles.bottomNavItem} ${styles.bottomNavItemActive}` : styles.bottomNavItem}
        aria-expanded={isSearchOpen}
        onClick={onSearchToggle}
      >
        <NavigationIcon icon={<LuSearch aria-hidden="true" />} />
        Cerca
      </button>
      <NavLink to="/preferiti" className={styles.bottomNavItem} onClick={onSearchClose}>
        <NavigationIcon
          icon={<LuHeart aria-hidden="true" />}
          count={favoritesCount}
          countDescription="tra brani e album preferiti"
        />
        Preferiti
      </NavLink>
      <button
        type="button"
        className={isQueueOpen ? `${styles.bottomNavItem} ${styles.bottomNavItemActive}` : styles.bottomNavItem}
        title={hasCurrentSong ? undefined : 'Nessun brano in coda'}
        disabled={!hasCurrentSong}
        aria-expanded={isQueueOpen}
        aria-controls="queue-panel"
        onClick={() => {
          onSearchClose()
          dispatch(toggleQueuePanel())
        }}
      >
        <NavigationIcon
          icon={<LuListMusic aria-hidden="true" />}
          count={upcomingSongsCount}
          countDescription="brani in coda"
        />
        Coda
      </button>
    </nav>
  )
}

export default MobileBottomNav
