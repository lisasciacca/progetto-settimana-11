import { useEffect, useId, useState } from 'react'
import type { FocusEvent, FormEvent, KeyboardEvent } from 'react'
import { Button, Form } from 'react-bootstrap'
import { LuHistory, LuSearch, LuTrash2, LuX } from 'react-icons/lu'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import {
  addSearchTerm,
  clearSearchHistory,
  removeSearchTerm,
  selectSearchTerms,
} from '../../../store/searchHistorySlice'
import styles from './SearchForm.module.css'

interface SearchFormProps {
  shouldAutoFocus?: boolean
  className?: string
  onSearch?: () => void
}

function SearchForm({ shouldAutoFocus = false, className, onSearch }: SearchFormProps) {
  const [searchText, setSearchText] = useState('')
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  // -1 means that no history entry is highlighted
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const dispatch = useAppDispatch()
  const searchTerms = useAppSelector(selectSearchTerms)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''
  const historyListId = useId()

  useEffect(() => {
    setSearchText(pathname === '/search' ? searchQuery : '')
  }, [pathname, searchQuery])

  const typedText = searchText.trim().toLowerCase()
  const visibleSearchTerms = searchTerms.filter((searchTerm) => searchTerm.toLowerCase().includes(typedText))
  // After the history entries there is one more option, which clears the whole history
  const clearOptionIndex = visibleSearchTerms.length
  const lastOptionIndex = clearOptionIndex
  const isHistoryVisible = isHistoryOpen && visibleSearchTerms.length > 0

  const search = (textToSearch: string) => {
    const trimmedText = textToSearch.trim()
    if (trimmedText === '') {
      return
    }

    dispatch(addSearchTerm(trimmedText))
    setSearchText(trimmedText)
    setIsHistoryOpen(false)
    setHighlightedIndex(-1)
    navigate(`/search?q=${encodeURIComponent(trimmedText)}`)
    onSearch?.()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    search(searchText)
  }

  const handleTextChange = (newText: string) => {
    setSearchText(newText)
    setIsHistoryOpen(true)
    setHighlightedIndex(-1)
  }

  const clearHistory = () => {
    dispatch(clearSearchHistory())
    setHighlightedIndex(-1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      if (isHistoryVisible) {
        event.preventDefault()
        setIsHistoryOpen(false)
        setHighlightedIndex(-1)
      }
      return
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (visibleSearchTerms.length === 0) {
        return
      }

      event.preventDefault()
      if (!isHistoryVisible) {
        setIsHistoryOpen(true)
        setHighlightedIndex(event.key === 'ArrowDown' ? 0 : lastOptionIndex)
        return
      }

      if (event.key === 'ArrowDown') {
        setHighlightedIndex((currentIndex) => (currentIndex >= lastOptionIndex ? 0 : currentIndex + 1))
      } else {
        setHighlightedIndex((currentIndex) => (currentIndex <= 0 ? lastOptionIndex : currentIndex - 1))
      }
      return
    }

    if (!isHistoryVisible || highlightedIndex === -1) {
      return
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      if (highlightedIndex === clearOptionIndex) {
        clearHistory()
      } else {
        search(visibleSearchTerms[highlightedIndex])
      }
    } else if (event.key === 'Delete' && highlightedIndex < clearOptionIndex) {
      event.preventDefault()
      dispatch(removeSearchTerm(visibleSearchTerms[highlightedIndex]))
      setHighlightedIndex(-1)
    }
  }

  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsHistoryOpen(false)
      setHighlightedIndex(-1)
    }
  }

  return (
    <Form onSubmit={handleSubmit} onBlur={handleBlur} role="search" className={className ? `${styles.searchForm} ${className}` : styles.searchForm}>
      <div className={styles.searchField}>
        <LuSearch aria-hidden="true" className={styles.searchFieldIcon} />
        <Form.Control
          type="search"
          role="combobox"
          className={styles.searchFieldInput}
          autoFocus={shouldAutoFocus}
          autoComplete="off"
          placeholder="Cerca…"
          aria-label="Cerca brani o artisti"
          aria-autocomplete="list"
          aria-expanded={isHistoryVisible}
          aria-controls={historyListId}
          aria-activedescendant={
            isHistoryVisible && highlightedIndex !== -1 ? `${historyListId}-${highlightedIndex}` : undefined
          }
          value={searchText}
          onChange={(event) => handleTextChange(event.target.value)}
          onFocus={() => setIsHistoryOpen(true)}
          onClick={() => setIsHistoryOpen(true)}
          onKeyDown={handleKeyDown}
        />
        <Button type="submit" variant="outline-light" className="visually-hidden">
          Cerca
        </Button>

        {isHistoryVisible && (
          // The mouse down is cancelled so that clicking an entry does not take the focus away from the input
          <div className={styles.searchHistory} onMouseDown={(event) => event.preventDefault()}>
            <ul id={historyListId} className={styles.searchHistoryList} role="listbox" aria-label="Ricerche recenti">
              {visibleSearchTerms.map((searchTerm, termIndex) => (
                <li
                  key={searchTerm}
                  id={`${historyListId}-${termIndex}`}
                  role="option"
                  aria-selected={termIndex === highlightedIndex}
                  className={
                    termIndex === highlightedIndex
                      ? `${styles.searchHistoryOption} ${styles.searchHistoryOptionHighlighted}`
                      : styles.searchHistoryOption
                  }
                  onMouseEnter={() => setHighlightedIndex(termIndex)}
                  onClick={() => search(searchTerm)}
                >
                  <LuHistory aria-hidden="true" className={styles.searchHistoryIcon} />
                  <span className={styles.searchHistoryText}>{searchTerm}</span>
                  <button
                    type="button"
                    tabIndex={-1}
                    className={styles.searchHistoryRemove}
                    aria-label={`Rimuovi ${searchTerm} dalla cronologia`}
                    onClick={(event) => {
                      event.stopPropagation()
                      dispatch(removeSearchTerm(searchTerm))
                    }}
                  >
                    <LuX aria-hidden="true" />
                  </button>
                </li>
              ))}
              <li
                id={`${historyListId}-${clearOptionIndex}`}
                role="option"
                aria-selected={highlightedIndex === clearOptionIndex}
                className={
                  highlightedIndex === clearOptionIndex
                    ? `${styles.searchHistoryOption} ${styles.searchHistoryClear} ${styles.searchHistoryOptionHighlighted}`
                    : `${styles.searchHistoryOption} ${styles.searchHistoryClear}`
                }
                onMouseEnter={() => setHighlightedIndex(clearOptionIndex)}
                onClick={clearHistory}
              >
                <LuTrash2 aria-hidden="true" className={styles.searchHistoryIcon} />
                Cancella cronologia
              </li>
            </ul>
          </div>
        )}
      </div>
    </Form>
  )
}

export default SearchForm
