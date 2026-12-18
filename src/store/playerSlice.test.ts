import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSongs } from '../test/createSong'
import playerReducer, {
  clearUpcomingSongs,
  playNextSong,
  playPreviousSong,
  playQueue,
  togglePlayback,
  toggleShuffle,
} from './playerSlice'

const emptyPlayerState = playerReducer(undefined, { type: 'test/init' })

function startPlaying(songCount: number, startIndex = 0) {
  return playerReducer(emptyPlayerState, playQueue({ songs: createSongs(songCount), startIndex }))
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('playerSlice', () => {
  it('plays the chosen song of a new queue', () => {
    const playerState = startPlaying(3, 1)

    expect(playerState.queue).toHaveLength(3)
    expect(playerState.currentSongIndex).toBe(1)
    expect(playerState.isPlaying).toBe(true)
  })

  it('moves to the next song and stops after the last one', () => {
    const secondSongState = playerReducer(startPlaying(2), playNextSong())
    const endState = playerReducer(secondSongState, playNextSong())

    expect(secondSongState.currentSongIndex).toBe(1)
    expect(endState.currentSongIndex).toBe(1)
    expect(endState.isPlaying).toBe(false)
  })

  it('goes back to the previous song, but not before the first one', () => {
    const backToFirst = playerReducer(startPlaying(3, 1), playPreviousSong())
    const stillFirst = playerReducer(backToFirst, playPreviousSong())

    expect(backToFirst.currentSongIndex).toBe(0)
    expect(stillFirst.currentSongIndex).toBe(0)
  })

  it('plays every song once with shuffle and then stops', () => {
    // With a random number of 0 the first song not played yet is always picked
    vi.spyOn(Math, 'random').mockReturnValue(0)
    let playerState = playerReducer(startPlaying(3), toggleShuffle())

    playerState = playerReducer(playerState, playNextSong())
    playerState = playerReducer(playerState, playNextSong())
    expect(playerState.playedSongIndexes).toEqual([0, 1, 2])

    playerState = playerReducer(playerState, playNextSong())
    expect(playerState.isPlaying).toBe(false)
  })

  it('removes only the songs after the current one when the queue is cleared', () => {
    const playerState = playerReducer(startPlaying(4, 1), clearUpcomingSongs())

    expect(playerState.queue.map((song) => song.id)).toEqual([1, 2])
    expect(playerState.currentSongIndex).toBe(1)
  })

  it('pauses and resumes the song', () => {
    const pausedState = playerReducer(startPlaying(2), togglePlayback())
    const resumedState = playerReducer(pausedState, togglePlayback())

    expect(pausedState.isPlaying).toBe(false)
    expect(resumedState.isPlaying).toBe(true)
  })
})
