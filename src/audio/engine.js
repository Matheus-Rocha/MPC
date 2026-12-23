const MASTER_VOLUME = 0.8

/**
 * Stores samples and plays them through the given AudioContext.
 * Signal path: source -> sample volume -> master volume -> speakers.
 */
export function createEngine(context) {
  const buffers = new Map()

  const master = context.createGain()
  master.gain.value = MASTER_VOLUME
  master.connect(context.destination)

  function loadSample(id, samples) {
    const buffer = context.createBuffer(1, samples.length, context.sampleRate)
    buffer.copyToChannel(samples, 0)
    buffers.set(id, buffer)
  }

  /** `when` uses the audio clock, in seconds. The default is right now. */
  function play(id, { when = context.currentTime, volume = 1 } = {}) {
    const buffer = buffers.get(id)
    if (!buffer) return

    // Browsers keep audio suspended until the user interacts with the page.
    if (context.state === 'suspended') context.resume()

    // A source can only play once, so every hit needs a new one.
    const source = context.createBufferSource()
    source.buffer = buffer

    const gain = context.createGain()
    gain.gain.value = volume

    source.connect(gain)
    gain.connect(master)
    source.start(when)
  }

  return { loadSample, play }
}
