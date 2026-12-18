import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Removes what a test has rendered, so that the next test starts from an empty page
afterEach(() => {
  cleanup()
  localStorage.clear()
})
