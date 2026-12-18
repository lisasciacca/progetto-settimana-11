import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { createSong } from '../test/createSong'
import ExplicitFilterProvider from './ExplicitFilterProvider'
import { useExplicitFilter } from './explicitFilterContext'

const songs = [
  createSong({ id: 1, title: 'Clean song' }),
  createSong({ id: 2, title: 'Explicit song', explicit_lyrics: true }),
]

function SongListForTest() {
  const { isExplicitHidden, toggleExplicitHidden, getVisibleSongs } = useExplicitFilter()

  return (
    <>
      <button type="button" onClick={toggleExplicitHidden}>
        {isExplicitHidden ? 'Mostra espliciti' : 'Nascondi espliciti'}
      </button>
      <ul>
        {getVisibleSongs(songs).map((song) => (
          <li key={song.id}>{song.title}</li>
        ))}
      </ul>
    </>
  )
}

function renderSongList() {
  return render(
    <ExplicitFilterProvider>
      <SongListForTest />
    </ExplicitFilterProvider>,
  )
}

describe('ExplicitFilterProvider', () => {
  it('hides the explicit songs and shows them again', async () => {
    const user = userEvent.setup()
    renderSongList()

    await user.click(screen.getByRole('button', { name: 'Nascondi espliciti' }))
    expect(screen.getByText('Clean song')).toBeInTheDocument()
    expect(screen.queryByText('Explicit song')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Mostra espliciti' }))
    expect(screen.getByText('Explicit song')).toBeInTheDocument()
  })

  it('remembers the choice', async () => {
    const user = userEvent.setup()
    const { unmount } = renderSongList()
    await user.click(screen.getByRole('button', { name: 'Nascondi espliciti' }))
    unmount()

    renderSongList()

    expect(screen.queryByText('Explicit song')).not.toBeInTheDocument()
  })
})
