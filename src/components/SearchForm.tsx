import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Form } from 'react-bootstrap'
import { LuSearch } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'

function SearchForm() {
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()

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
