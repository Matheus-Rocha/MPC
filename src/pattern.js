export const STEP_COUNT = 16

/**
 * A pattern maps each pad id to its 16 steps: { 'pad-1': [true, false, ...] }.
 * Pads without any step yet are simply missing.
 */
export function isStepOn(pattern, padId, step) {
  return pattern[padId]?.[step] ?? false
}

/** Returns a new pattern, because React only redraws when it gets a new object. */
export function toggleStep(pattern, padId, step) {
  const steps = pattern[padId] ?? Array(STEP_COUNT).fill(false)
  return { ...pattern, [padId]: steps.with(step, !steps[step]) }
}

export function getPadIdsAtStep(pattern, step) {
  return Object.keys(pattern).filter((padId) => pattern[padId][step])
}
