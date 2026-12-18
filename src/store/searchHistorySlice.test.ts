import { describe, expect, it } from 'vitest'
import searchHistoryReducer, { addSearchTerm } from './searchHistorySlice'

const emptyHistoryState = searchHistoryReducer(undefined, { type: 'test/init' })

describe('searchHistorySlice', () => {
  it('puts the latest search first and moves a repeated one to the front', () => {
    let historyState = searchHistoryReducer(emptyHistoryState, addSearchTerm('eminem'))
    historyState = searchHistoryReducer(historyState, addSearchTerm('daft punk'))
    historyState = searchHistoryReducer(historyState, addSearchTerm('EMINEM'))

    expect(historyState.searchTerms).toEqual(['EMINEM', 'daft punk'])
  })

  it('keeps only the last 8 searches', () => {
    let historyState = emptyHistoryState
    for (let searchNumber = 1; searchNumber <= 10; searchNumber += 1) {
      historyState = searchHistoryReducer(historyState, addSearchTerm(`search ${searchNumber}`))
    }

    expect(historyState.searchTerms).toHaveLength(8)
    expect(historyState.searchTerms[0]).toBe('search 10')
    expect(historyState.searchTerms[7]).toBe('search 3')
  })
})
