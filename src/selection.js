/** Shortest part of the audio that can be selected, in seconds. */
export const MIN_SELECTION_SECONDS = 0.01

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max))
}

/**
 * Builds a selection from the two ends of a drag, in any direction.
 * Returns null when the drag is too short, as in a simple click.
 */
export function selectRange(from, to, duration) {
  const start = clamp(Math.min(from, to), 0, duration)
  const end = clamp(Math.max(from, to), 0, duration)
  return end - start < MIN_SELECTION_SECONDS ? null : { start, end }
}

export function moveStart(selection, start) {
  return {
    ...selection,
    start: clamp(start, 0, selection.end - MIN_SELECTION_SECONDS),
  }
}

export function moveEnd(selection, end, duration) {
  return {
    ...selection,
    end: clamp(end, selection.start + MIN_SELECTION_SECONDS, duration),
  }
}
