import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Form, InputGroup } from 'react-bootstrap'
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
      <InputGroup>
        <Form.Control
          type="search"
          placeholder="Cerca brani o artisti"
          aria-label="Cerca brani o artisti"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <Button type="submit" variant="outline-light">
          Cerca
        </Button>
      </InputGroup>
    </Form>
  )
}

export default SearchForm
