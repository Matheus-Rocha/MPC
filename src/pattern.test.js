import { describe, expect, it } from 'vitest'
import { getPadIdsAtStep, isStepOn, toggleStep } from './pattern.js'

describe('pattern', () => {
  it('turns a step on and off', () => {
    const on = toggleStep({}, 'pad-1', 4)
    expect(isStepOn(on, 'pad-1', 4)).toBe(true)
    expect(isStepOn(on, 'pad-1', 5)).toBe(false)
    expect(isStepOn(toggleStep(on, 'pad-1', 4), 'pad-1', 4)).toBe(false)
  })

  it('does not change the original pattern', () => {
    const original = toggleStep({}, 'pad-1', 0)
    toggleStep(original, 'pad-1', 0)
    expect(isStepOn(original, 'pad-1', 0)).toBe(true)
  })

  it('lists every pad that plays at a step', () => {
    let pattern = toggleStep({}, 'pad-1', 0)
    pattern = toggleStep(pattern, 'pad-3', 0)
    pattern = toggleStep(pattern, 'pad-2', 4)
    expect(getPadIdsAtStep(pattern, 0)).toEqual(['pad-1', 'pad-3'])
    expect(getPadIdsAtStep(pattern, 1)).toEqual([])
  })
})
