import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Form } from 'react-bootstrap'
import { LuSearch } from 'react-icons/lu'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

interface SearchFormProps {
  shouldAutoFocus?: boolean
}

function SearchForm({ shouldAutoFocus = false }: SearchFormProps) {
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''

  useEffect(() => {
    setSearchText(pathname === '/search' ? searchQuery : '')
  }, [pathname, searchQuery])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedSearchText = searchText.trim()
    if (trimmedSearchText === '') {
      return
    }

    navigate(`/search?q=${encodeURIComponent(trimmedSearchText)}`)
  }

  return (
    <Form onSubmit={handleSubmit} role="search" className="search-form">
      <div className="search-field">
        <LuSearch aria-hidden="true" className="search-field-icon" />
        <Form.Control
          type="search"
          className="search-field-input"
          autoFocus={shouldAutoFocus}
          placeholder="Cerca brani o artisti"
          aria-label="Cerca brani o artisti"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <Button type="submit" variant="outline-light" className="visually-hidden">
          Cerca
        </Button>
      </div>
    </Form>
  )
}

export default SearchForm
