import { describe, expect, it } from 'vitest'
import { createSong } from '../test/createSong'
import likedReducer, {
  selectLikedSongsCount,
  selectLikedSongsTotalDuration,
  toggleLikedSong,
} from './likedSlice'
import type { RootState } from './index'

const emptyLikedState = likedReducer(undefined, { type: 'test/init' })

describe('likedSlice', () => {
  it('adds a song to the favorites and removes it with a second toggle', () => {
    const song = createSong({ id: 7 })
    const likedState = likedReducer(emptyLikedState, toggleLikedSong(song))
    const unlikedState = likedReducer(likedState, toggleLikedSong(song))

    expect(likedState.likedSongs).toEqual([song])
    expect(unlikedState.likedSongs).toEqual([])
  })

  it('counts the favorite songs and adds up their duration', () => {
    let likedState = likedReducer(emptyLikedState, toggleLikedSong(createSong({ id: 1, duration: 100 })))
    likedState = likedReducer(likedState, toggleLikedSong(createSong({ id: 2, duration: 50 })))
    // The selectors only read the liked songs, so a state with just that part is enough here
    const rootState = { liked: likedState } as RootState

    expect(selectLikedSongsCount(rootState)).toBe(2)
    expect(selectLikedSongsTotalDuration(rootState)).toBe(150)
  })
})
