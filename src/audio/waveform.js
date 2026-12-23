/**
 * Reduces audio to one { min, max } pair per screen column.
 *
 * A song has millions of samples and a screen has about a thousand columns, so
 * each column shows the lowest and highest values of its slice of the audio.
 * `channels` holds one list of samples per channel (two for stereo).
 */
export function getPeaks(channels, columnCount) {
  const { length } = channels[0]

  return Array.from({ length: columnCount }, (_, column) => {
    const start = Math.floor((column * length) / columnCount)
    const end = Math.floor(((column + 1) * length) / columnCount)
    let min = 0
    let max = 0
    for (const samples of channels) {
      for (let i = start; i < end; i++) {
        if (samples[i] < min) min = samples[i]
        if (samples[i] > max) max = samples[i]
      }
    }
    return { min, max }
  })
}
