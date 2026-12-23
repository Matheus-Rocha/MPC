import { describe, expect, it } from 'vitest'
import { chopChannels } from './chop.js'

const SAMPLE_RATE = 1000

function createRamp() {
  return Float32Array.from({ length: 1000 }, (_, i) => i / 1000)
}

describe('chopChannels', () => {
  it('copies only the selected part of every channel', () => {
    const chops = chopChannels([createRamp(), createRamp()], SAMPLE_RATE, {
      start: 0.2,
      end: 0.5,
    })
    expect(chops).toHaveLength(2)
    expect(chops[0]).toHaveLength(300)
    expect(chops[0][150]).toBeCloseTo(0.35)
  })

  it('starts and ends in silence to avoid clicks', () => {
    const [chop] = chopChannels([createRamp()], SAMPLE_RATE, { start: 0.2, end: 0.5 })
    expect(chop[0]).toBe(0)
    expect(chop.at(-1)).toBe(0)
  })

  it('does not change the original audio', () => {
    const original = createRamp()
    chopChannels([original], SAMPLE_RATE, { start: 0.2, end: 0.5 })
    expect(original).toEqual(createRamp())
  })
})
