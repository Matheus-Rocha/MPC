import { describe, expect, it } from 'vitest'
import { createHiHat, createKick, createSnare } from './drums.js'

const SAMPLE_RATE = 44100

describe.each([
  ['kick', createKick, 0.5],
  ['snare', createSnare, 0.25],
  ['hi-hat', createHiHat, 0.1],
])('%s', (_name, createSound, duration) => {
  const samples = createSound(SAMPLE_RATE)
  const peak = samples.reduce((max, s) => Math.max(max, Math.abs(s)), 0)

  it('has the expected duration', () => {
    expect(samples.length).toBe(Math.round(SAMPLE_RATE * duration))
  })

  it('is audible and does not distort', () => {
    expect(peak).toBeGreaterThan(0.2)
    expect(peak).toBeLessThanOrEqual(1)
  })

  it('ends in near silence to avoid a click', () => {
    expect(Math.abs(samples.at(-1))).toBeLessThan(0.001)
  })
})
