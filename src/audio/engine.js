const MASTER_VOLUME = 0.8

/**
 * Stores samples and plays them through the given AudioContext.
 * Signal path: source -> sample volume -> master volume -> speakers.
 */
export function createEngine(context) {
  const buffers = new Map()
  // Start time of every source that has not finished yet.
  const activeSources = new Map()

  const master = context.createGain()
  master.gain.value = MASTER_VOLUME
  master.connect(context.destination)

  function loadSample(id, samples) {
    const buffer = context.createBuffer(1, samples.length, context.sampleRate)
    buffer.copyToChannel(samples, 0)
    buffers.set(id, buffer)
  }

  /** Turns the bytes of an MP3, WAV or similar file into an AudioBuffer. */
  function decode(fileBytes) {
    return context.decodeAudioData(fileBytes)
  }

  /** Browsers keep audio suspended until the user interacts with the page. */
  function resume() {
    if (context.state === 'suspended') context.resume()
  }

  function getTime() {
    return context.currentTime
  }

  /** `when` uses the audio clock, in seconds. The default is right now. */
  function play(id, { when = context.currentTime, volume = 1 } = {}) {
    const buffer = buffers.get(id)
    if (!buffer) return

    resume()

    // A source can only play once, so every hit needs a new one.
    const source = context.createBufferSource()
    source.buffer = buffer

    const gain = context.createGain()
    gain.gain.value = volume

    source.connect(gain)
    gain.connect(master)
    source.start(when)

    activeSources.set(source, when)
    source.onended = () => activeSources.delete(source)
  }

  /** Cancels sounds booked for later. Sounds already playing ring out. */
  function cancelScheduled() {
    for (const [source, when] of activeSources) {
      if (when > context.currentTime) source.stop()
    }
  }

  return { cancelScheduled, decode, getTime, loadSample, play, resume }
}
