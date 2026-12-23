import { describe, expect, it } from 'vitest'
import { getPadIdFromKeyEvent, PADS } from './pads.js'

describe('PADS', () => {
  it('has 16 pads with unique ids and keys', () => {
    expect(PADS).toHaveLength(16)
    expect(new Set(PADS.map((pad) => pad.id)).size).toBe(16)
    expect(new Set(PADS.map((pad) => pad.key)).size).toBe(16)
  })

  it('numbers the pads from the bottom left, like an MPC', () => {
    expect(PADS[0]).toMatchObject({ number: 13, key: '1' })
    expect(PADS[12]).toMatchObject({ number: 1, key: 'Z' })
    expect(PADS[15]).toMatchObject({ number: 4, key: 'V' })
  })
})

describe('getPadIdFromKeyEvent', () => {
  it('finds the pad for letters and digits', () => {
    expect(getPadIdFromKeyEvent({ code: 'KeyZ' })).toBe('pad-1')
    expect(getPadIdFromKeyEvent({ code: 'Digit4' })).toBe('pad-16')
  })

  it('ignores keys without a pad', () => {
    expect(getPadIdFromKeyEvent({ code: 'KeyP' })).toBeNull()
  })

  it('ignores repeats from a held key', () => {
    expect(getPadIdFromKeyEvent({ code: 'KeyZ', repeat: true })).toBeNull()
  })

  it.each(['ctrlKey', 'metaKey', 'altKey'])('ignores shortcuts with %s', (modifier) => {
    expect(getPadIdFromKeyEvent({ code: 'KeyR', [modifier]: true })).toBeNull()
  })
})
