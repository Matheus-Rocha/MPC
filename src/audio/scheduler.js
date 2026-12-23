import { STEP_COUNT } from '../pattern.js'
import { secondsPerStep } from './timing.js'

const CHECK_INTERVAL_MS = 25
const LOOKAHEAD_SECONDS = 0.1
const START_DELAY_SECONDS = 0.05

/**
 * Calls `onStep(step, when)` a little before each step is due.
 *
 * setInterval can be late, so it never decides when a note sounds. It only
 * wakes this code up to book the next notes on the precise audio clock.
 */
export function createScheduler({ getTime, getBpm, onStep }) {
  let timer = null
  let nextStep = 0
  let nextStepTime = 0

  function scheduleUpcomingSteps() {
    const now = getTime()
    // After a long freeze, carry on from now instead of rushing missed steps.
    if (nextStepTime < now) nextStepTime = now

    while (nextStepTime < now + LOOKAHEAD_SECONDS) {
      onStep(nextStep, nextStepTime)
      nextStep = (nextStep + 1) % STEP_COUNT
      nextStepTime += secondsPerStep(getBpm())
    }
  }

  function start() {
    if (timer !== null) return
    nextStep = 0
    nextStepTime = getTime() + START_DELAY_SECONDS
    scheduleUpcomingSteps()
    timer = setInterval(scheduleUpcomingSteps, CHECK_INTERVAL_MS)
  }

  function stop() {
    clearInterval(timer)
    timer = null
  }

  return { start, stop }
}
