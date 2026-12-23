/**
 * Drum sounds built from math instead of audio files.
 * Each function returns mono samples: a list of numbers between -1 and 1.
 */

function renderSamples(sampleRate, duration, getSample) {
  const samples = new Float32Array(Math.round(sampleRate * duration))
  for (let i = 0; i < samples.length; i++) {
    const time = i / sampleRate
    // Fade to zero by the end, so the sound does not stop with a click.
    const fade = 1 - time / duration
    samples[i] = getSample(time) * fade
  }
  return samples
}

function noise() {
  return Math.random() * 2 - 1
}

/** A sine wave whose pitch drops quickly from 150 Hz to 50 Hz. */
export function createKick(sampleRate) {
  let phase = 0
  return renderSamples(sampleRate, 0.5, (time) => {
    const frequency = 50 + 100 * Math.exp(-time * 30)
    const sample = Math.sin(phase) * Math.exp(-time * 6)
    phase += (2 * Math.PI * frequency) / sampleRate
    return sample
  })
}

/** Noise for the snare wires plus a short tone for the drum body. */
export function createSnare(sampleRate) {
  return renderSamples(sampleRate, 0.25, (time) => {
    const wires = noise() * Math.exp(-time * 18) * 0.6
    const body = Math.sin(2 * Math.PI * 180 * time) * Math.exp(-time * 25) * 0.4
    return wires + body
  })
}

/** Very short noise with the low frequencies removed. */
export function createHiHat(sampleRate) {
  let previous = 0
  return renderSamples(sampleRate, 0.1, (time) => {
    const current = noise()
    // Subtracting the previous value keeps only fast changes: the treble.
    const treble = (current - previous) / 2
    previous = current
    return treble * Math.exp(-time * 40) * 0.7
  })
}
