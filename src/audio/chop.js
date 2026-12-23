const EDGE_FADE_SECONDS = 0.003

/**
 * Copies the part between `start` and `end` (in seconds) of every channel.
 * Short fades at both edges avoid clicks when the cut lands mid-wave.
 */
export function chopChannels(channels, sampleRate, { start, end }) {
  const first = Math.round(start * sampleRate)
  const last = Math.round(end * sampleRate)

  return channels.map((samples) => {
    // slice makes a copy, so the original audio stays intact.
    const chop = samples.slice(first, last)
    const fadeLength = Math.min(
      Math.round(EDGE_FADE_SECONDS * sampleRate),
      Math.floor(chop.length / 2),
    )
    for (let i = 0; i < fadeLength; i++) {
      const volume = i / fadeLength
      chop[i] *= volume
      chop[chop.length - 1 - i] *= volume
    }
    return chop
  })
}
