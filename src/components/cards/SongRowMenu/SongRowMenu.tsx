import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import { LuEllipsisVertical, LuHeart, LuListPlus } from 'react-icons/lu'
import styles from './SongRowMenu.module.css'

interface SongRowMenuProps {
  songTitle: string
  isLiked: boolean
  onAddToQueue: () => void
  onToggleLiked: () => void
}

// The "three dots" menu of a song row on phones: it holds the queue and favorites actions
function SongRowMenu({ songTitle, isLiked, onAddToQueue, onToggleLiked }: SongRowMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!isOpen) {
      return
    }

    listRef.current?.querySelector<HTMLButtonElement>('button')?.focus()

    const closeOnOutsideTouch = (event: Event) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideTouch)
    return () => document.removeEventListener('pointerdown', closeOnOutsideTouch)
  }, [isOpen])

  const closeMenu = () => {
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  const runAction = (action: () => void) => {
    action()
    closeMenu()
  }

  const handleListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const menuButtons = Array.from(listRef.current?.querySelectorAll('button') ?? [])
    const focusedIndex = menuButtons.findIndex((menuButton) => menuButton === document.activeElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      menuButtons[Math.min(focusedIndex + 1, menuButtons.length - 1)]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      menuButtons[Math.max(focusedIndex - 1, 0)]?.focus()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      closeMenu()
    } else if (event.key === 'Tab') {
      setIsOpen(false)
    }
  }

  // The row plays the song when it is clicked, so clicks inside the menu must not reach it
  const stopRowClick = (event: MouseEvent<HTMLElement>) => event.stopPropagation()

  return (
    <div className={styles.songRowMenu} ref={menuRef} onClick={stopRowClick}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.songRowMenuButton}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-label={`Altre azioni per ${songTitle}`}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        <LuEllipsisVertical aria-hidden="true" />
      </button>

      {isOpen && (
        <ul ref={listRef} id={listId} className={styles.songRowMenuList} role="menu" onKeyDown={handleListKeyDown}>
          <li role="none">
            <button type="button" role="menuitem" className={styles.songRowMenuItem} onClick={() => runAction(onAddToQueue)}>
              <LuListPlus aria-hidden="true" />
              Aggiungi alla coda
            </button>
          </li>
          <li role="none">
            <button type="button" role="menuitem" className={styles.songRowMenuItem} onClick={() => runAction(onToggleLiked)}>
              <LuHeart aria-hidden="true" fill={isLiked ? 'currentColor' : 'none'} />
              {isLiked ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}

export default SongRowMenu
