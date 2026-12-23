import { createHiHat, createKick, createSnare } from './drums.js'
import { createEngine } from './engine.js'

let engine

/** Creates the engine on first use, which must follow a user interaction. */
export function getEngine() {
  if (!engine) {
    const context = new AudioContext()
    engine = createEngine(context)
    engine.loadSample('pad-1', [createKick(context.sampleRate)])
    engine.loadSample('pad-2', [createSnare(context.sampleRate)])
    engine.loadSample('pad-3', [createHiHat(context.sampleRate)])
  }
  return engine
}
