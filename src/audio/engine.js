const MASTER_VOLUME = 0.8
const CUT_FADE_SECONDS = 0.005

/**
 * Stores samples and plays them through the given AudioContext.
 * Signal path: source -> sample volume -> master volume -> speakers.
 */
export function createEngine(context) {
  const buffers = new Map()
  // Sounds that are playing or booked for later.
  const activeSounds = new Set()

  const master = context.createGain()
  master.gain.value = MASTER_VOLUME
  master.connect(context.destination)

  /** `channels` holds one list of samples per channel (two for stereo). */
  function loadSample(id, channels) {
    const buffer = context.createBuffer(
      channels.length,
      channels[0].length,
      context.sampleRate,
    )
    channels.forEach((samples, channel) => buffer.copyToChannel(samples, channel))
    buffers.set(id, buffer)
  }

  /** Turns the bytes of an MP3, WAV or similar file into lists of samples. */
  async function decode(fileBytes) {
    const buffer = await context.decodeAudioData(fileBytes)
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) =>
      buffer.getChannelData(channel),
    )
    return { channels, sampleRate: buffer.sampleRate, duration: buffer.duration }
  }

  /** Browsers keep audio suspended until the user interacts with the page. */
  function resume() {
    if (context.state === 'suspended') context.resume()
  }

  function getTime() {
    return context.currentTime
  }

  function cutSound(sound, time) {
    if (time >= sound.end) return
    sound.end = time

    if (time <= sound.start) {
      sound.source.stop()
      return
    }
    // A very short fade avoids the click of an abrupt cut.
    const { gain } = sound.gain
    gain.setValueAtTime(sound.volume, time)
    gain.linearRampToValueAtTime(0, time + CUT_FADE_SECONDS)
    sound.source.stop(time + CUT_FADE_SECONDS)
  }

  /**
   * `when` uses the audio clock, in seconds. The default is right now.
   * Like on an MPC, a new hit cuts the previous sound of the same pad.
   */
  function play(id, { when = context.currentTime, volume = 1 } = {}) {
    const buffer = buffers.get(id)
    if (!buffer) return

    resume()

    let nextStart = Infinity
    for (const sound of activeSounds) {
      if (sound.id !== id) continue
      if (sound.start <= when) cutSound(sound, when)
      else nextStart = Math.min(nextStart, sound.start)
    }

    // A source can only play once, so every hit needs a new one.
    const source = context.createBufferSource()
    source.buffer = buffer

    const gain = context.createGain()
    gain.gain.value = volume

    source.connect(gain)
    gain.connect(master)
    source.start(when)

    const sound = { id, source, gain, volume, start: when, end: when + buffer.duration }
    activeSounds.add(sound)
    source.onended = () => activeSounds.delete(sound)

    // The sequencer may have already booked the next hit of this pad.
    cutSound(sound, nextStart)
  }

  /** Silences what is playing and cancels what is booked for later. */
  function stopAll() {
    for (const sound of activeSounds) cutSound(sound, context.currentTime)
  }

  return { decode, getTime, loadSample, play, resume, stopAll }
}
