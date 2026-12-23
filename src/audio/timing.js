const SECONDS_PER_MINUTE = 60
const STEPS_PER_BEAT = 4

/** Duration of one sequencer step (a sixteenth note), in seconds. */
export function secondsPerStep(bpm) {
  return SECONDS_PER_MINUTE / bpm / STEPS_PER_BEAT
}
