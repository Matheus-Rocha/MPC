import { describe, expect, it } from 'vitest'
import { moveEnd, moveStart, selectRange } from './selection.js'

describe('selectRange', () => {
  it('accepts drags in both directions', () => {
    expect(selectRange(1, 3, 4)).toEqual({ start: 1, end: 3 })
    expect(selectRange(3, 1, 4)).toEqual({ start: 1, end: 3 })
  })

  it('stays inside the audio when the drag leaves it', () => {
    expect(selectRange(2, 9, 4)).toEqual({ start: 2, end: 4 })
    expect(selectRange(2, -5, 4)).toEqual({ start: 0, end: 2 })
  })

  it('ignores a click without a drag', () => {
    expect(selectRange(2, 2, 4)).toBeNull()
  })
})

describe('moveStart and moveEnd', () => {
  it('move one side of the selection', () => {
    expect(moveStart({ start: 1, end: 3 }, 2)).toEqual({ start: 2, end: 3 })
    expect(moveEnd({ start: 1, end: 3 }, 2, 4)).toEqual({ start: 1, end: 2 })
  })

  it('never let the start pass the end', () => {
    expect(moveStart({ start: 1, end: 3 }, 5).start).toBeCloseTo(2.99)
    expect(moveEnd({ start: 1, end: 3 }, 0, 4).end).toBeCloseTo(1.01)
  })
})
