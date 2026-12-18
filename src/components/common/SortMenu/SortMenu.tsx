import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { LuArrowUpDown, LuCheck, LuChevronDown } from 'react-icons/lu'
import { songSortOptions } from '../../../utils/sortSongs'
import type { SongSortCriteria } from '../../../utils/sortSongs'
import styles from './SortMenu.module.css'

interface SortMenuProps {
  selectedCriteria: SongSortCriteria
  onSelect: (criteria: SongSortCriteria) => void
}

function SortMenu({ selectedCriteria, onSelect }: SortMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(0)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()

  const selectedIndex = songSortOptions.findIndex((sortOption) => sortOption.criteria === selectedCriteria)
  const selectedOption = songSortOptions[selectedIndex] ?? songSortOptions[0]

  useEffect(() => {
    if (!isOpen) {
      return
    }

    listRef.current?.focus()

    function closeOnOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', closeOnOutsideClick)

    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
    }
  }, [isOpen])

  function openMenu() {
    setHighlightedIndex(Math.max(selectedIndex, 0))
    setIsOpen(true)
  }

  function closeMenu() {
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  function selectOption(criteria: SongSortCriteria) {
    onSelect(criteria)
    closeMenu()
  }

  function handleListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const lastIndex = songSortOptions.length - 1

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlightedIndex((currentIndex) => Math.min(currentIndex + 1, lastIndex))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlightedIndex((currentIndex) => Math.max(currentIndex - 1, 0))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setHighlightedIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setHighlightedIndex(lastIndex)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      selectOption(songSortOptions[highlightedIndex].criteria)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      closeMenu()
    } else if (event.key === 'Tab') {
      setIsOpen(false)
    }
  }

  return (
    <div className={styles.sortMenu} ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.sortMenuButton}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-label={`Ordina per: ${selectedOption.label}`}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
      >
        <LuArrowUpDown aria-hidden="true" />
        {selectedOption.label}
        <LuChevronDown aria-hidden="true" className="sort-menu-arrow" />
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          id={listId}
          className={styles.sortMenuList}
          role="listbox"
          tabIndex={-1}
          aria-label="Ordina i risultati per"
          aria-activedescendant={`${listId}-${highlightedIndex}`}
          onKeyDown={handleListKeyDown}
        >
          {songSortOptions.map((sortOption, optionIndex) => (
            <li
              key={sortOption.criteria}
              id={`${listId}-${optionIndex}`}
              role="option"
              aria-selected={sortOption.criteria === selectedCriteria}
              className={
                styles.sortMenuOption +
                (optionIndex === highlightedIndex ? styles.sortMenuOptionHighlighted : '') +
                (sortOption.criteria === selectedCriteria ? styles.sortMenuOptionSelected : '')
              }
              onMouseEnter={() => setHighlightedIndex(optionIndex)}
              onClick={() => selectOption(sortOption.criteria)}
            >
              {sortOption.label}
              {sortOption.criteria === selectedCriteria && <LuCheck aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SortMenu
