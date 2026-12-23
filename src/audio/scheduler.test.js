import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createScheduler } from './scheduler.js'

let now
let bpm
let steps
let scheduler

/** Moves the audio clock and the timers together, in small slices. */
function advance(seconds) {
  for (let i = 0; i < Math.round(seconds * 100); i++) {
    now += 0.01
    vi.advanceTimersByTime(10)
  }
}

beforeEach(() => {
  vi.useFakeTimers()
  now = 0
  bpm = 120
  steps = []
  scheduler = createScheduler({
    getTime: () => now,
    getBpm: () => bpm,
    onStep: (step, when) => steps.push({ step, when }),
  })
})

afterEach(() => {
  scheduler.stop()
  vi.useRealTimers()
})

describe('createScheduler', () => {
  it('spaces steps evenly, even though the timer is not aligned to them', () => {
    scheduler.start()
    advance(2)
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i].when - steps[i - 1].when).toBeCloseTo(0.125)
    }
  })

  it('goes back to the first step after the 16th', () => {
    scheduler.start()
    advance(2.2)
    expect(steps.slice(0, 17).map(({ step }) => step)).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0,
    ])
  })

  it('follows tempo changes while playing', () => {
    scheduler.start()
    advance(0.5)
    bpm = 60
    advance(1)
    expect(steps.at(-1).when - steps.at(-2).when).toBeCloseTo(0.25)
  })

  it('stops, and starts again from the first step', () => {
    scheduler.start()
    advance(0.5)
    scheduler.stop()
    const count = steps.length
    advance(1)
    expect(steps).toHaveLength(count)

    scheduler.start()
    expect(steps.at(-1).step).toBe(0)
  })

  it('does not run twice when started twice', () => {
    scheduler.start()
    scheduler.start()
    expect(steps).toHaveLength(1)
  })

  it('does not rush missed steps after a freeze', () => {
    scheduler.start()
    const count = steps.length
    now += 10
    vi.advanceTimersByTime(25)
    expect(steps).toHaveLength(count + 1)
    expect(steps.at(-1).when).toBe(now)
  })
})
