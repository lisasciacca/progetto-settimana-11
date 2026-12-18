import { describe, expect, it } from 'vitest'
import { createSongs } from '../test/createSong'
import { playQueue } from './playerSlice'
import recentReducer from './recentSlice'

const emptyRecentState = recentReducer(undefined, { type: 'test/init' })

describe('recentSlice', () => {
  it('puts the song that starts playing at the front, without repeating it', () => {
    const songs = createSongs(3)
    let recentState = recentReducer(emptyRecentState, playQueue({ songs, startIndex: 0 }))
    recentState = recentReducer(recentState, playQueue({ songs, startIndex: 2 }))
    recentState = recentReducer(recentState, playQueue({ songs, startIndex: 0 }))

    expect(recentState.recentSongs.map((song) => song.id)).toEqual([1, 3])
  })

  it('keeps only the last 10 songs', () => {
    const songs = createSongs(12)
    let recentState = emptyRecentState
    songs.forEach((_song, songIndex) => {
      recentState = recentReducer(recentState, playQueue({ songs, startIndex: songIndex }))
    })

    expect(recentState.recentSongs).toHaveLength(10)
    expect(recentState.recentSongs[0].id).toBe(12)
    expect(recentState.recentSongs[9].id).toBe(3)
  })
})
