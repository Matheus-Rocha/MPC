import { describe, expect, it, vi } from 'vitest'
import { createEngine } from './engine.js'

// Node has no Web Audio API, so the tests use a minimal stand-in.
function createFakeContext({ state = 'running' } = {}) {
  const sources = []
  const gains = []
  return {
    sources,
    gains,
    state,
    currentTime: 2,
    sampleRate: 44100,
    destination: {},
    resume: vi.fn(),
    createGain() {
      const gain = { gain: { value: 1 }, connect: vi.fn() }
      gains.push(gain)
      return gain
    },
    createBuffer: () => ({ copyToChannel: vi.fn() }),
    createBufferSource() {
      const source = { connect: vi.fn(), start: vi.fn(), stop: vi.fn() }
      sources.push(source)
      return source
    },
  }
}

function createLoadedEngine(context) {
  const engine = createEngine(context)
  engine.loadSample('kick', new Float32Array(10))
  return engine
}

describe('createEngine', () => {
  it('plays a loaded sample right now by default', () => {
    const context = createFakeContext()
    createLoadedEngine(context).play('kick')
    expect(context.sources[0].start).toHaveBeenCalledWith(2)
  })

  it('plays at the requested time and volume', () => {
    const context = createFakeContext()
    createLoadedEngine(context).play('kick', { when: 5, volume: 0.5 })
    expect(context.sources[0].start).toHaveBeenCalledWith(5)
    expect(context.gains.at(-1).gain.value).toBe(0.5)
  })

  it('creates a new source for every hit', () => {
    const context = createFakeContext()
    const engine = createLoadedEngine(context)
    engine.play('kick')
    engine.play('kick')
    expect(context.sources).toHaveLength(2)
  })

  it('ignores samples that were not loaded', () => {
    const context = createFakeContext()
    createLoadedEngine(context).play('cowbell')
    expect(context.sources).toHaveLength(0)
  })

  it('wakes up a suspended context', () => {
    const context = createFakeContext({ state: 'suspended' })
    createLoadedEngine(context).play('kick')
    expect(context.resume).toHaveBeenCalled()
  })
  it('cancels only the sounds that have not started', () => {
    const context = createFakeContext()
    const engine = createLoadedEngine(context)
    engine.play('kick')
    engine.play('kick', { when: 5 })
    engine.cancelScheduled()
    expect(context.sources[0].stop).not.toHaveBeenCalled()
    expect(context.sources[1].stop).toHaveBeenCalled()
  })
})
