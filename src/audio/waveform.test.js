import { describe, expect, it } from 'vitest'
import { getPeaks } from './waveform.js'

describe('getPeaks', () => {
  it('finds the lowest and highest value of each column', () => {
    const samples = new Float32Array([0.5, -0.25, 0.75, -1])
    expect(getPeaks([samples], 2)).toEqual([
      { min: -0.25, max: 0.5 },
      { min: -1, max: 0.75 },
    ])
  })

  it('combines the channels, so sound on one side still shows', () => {
    const left = new Float32Array([0, 0])
    const right = new Float32Array([0.5, -0.5])
    expect(getPeaks([left, right], 1)).toEqual([{ min: -0.5, max: 0.5 }])
  })

  it('includes every sample when the length does not divide evenly', () => {
    const samples = new Float32Array(10)
    samples[9] = 1
    expect(getPeaks([samples], 3).at(-1).max).toBe(1)
  })

  it('handles audio shorter than the number of columns', () => {
    const peaks = getPeaks([new Float32Array([1])], 4)
    expect(peaks).toHaveLength(4)
    expect(peaks.filter(({ max }) => max === 1)).toHaveLength(1)
  })
})
