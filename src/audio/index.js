import { createHiHat, createKick, createSnare } from './drums.js'
import { createEngine } from './engine.js'

let engine

/** Creates the engine on first use, which must follow a user interaction. */
export function getEngine() {
  if (!engine) {
    const context = new AudioContext()
    engine = createEngine(context)
    engine.loadSample('kick', createKick(context.sampleRate))
    engine.loadSample('snare', createSnare(context.sampleRate))
    engine.loadSample('hihat', createHiHat(context.sampleRate))
  }
  return engine
}
