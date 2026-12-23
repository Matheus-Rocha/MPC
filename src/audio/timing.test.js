import { describe, expect, it } from 'vitest'
import { secondsPerStep } from './timing.js'

describe('secondsPerStep', () => {
  it('returns the length of a sixteenth note', () => {
    expect(secondsPerStep(120)).toBeCloseTo(0.125)
  })

  it('makes steps shorter as the tempo goes up', () => {
    expect(secondsPerStep(140)).toBeLessThan(secondsPerStep(90))
  })
})
