import { describe, expect, it } from 'vitest'
import { createSong } from '../test/createSong'
import { sortSongs } from './sortSongs'
import type { SongSortCriteria } from './sortSongs'

const songs = [
  createSong({ id: 1, title: 'Zebra', rank: 100, duration: 300 }),
  createSong({ id: 2, title: 'Èco', rank: 900, duration: 100 }),
  createSong({ id: 3, title: 'Alba', rank: 500, duration: 200 }),
]

describe('sortSongs', () => {
  it.each<[SongSortCriteria, number[]]>([
    ['relevance', [1, 2, 3]],
    ['popularity', [2, 3, 1]],
    ['title', [3, 2, 1]],
    ['duration', [2, 3, 1]],
  ])('sorts by %s', (criteria, expectedIds) => {
    expect(sortSongs(songs, criteria).map((song) => song.id)).toEqual(expectedIds)
  })
})
