import { useEffect, useRef, useState } from 'react'
import { getEngine } from './audio/index.js'
import { createScheduler } from './audio/scheduler.js'
import { getPadIdsAtStep } from './pattern.js'

/** Connects the scheduler to React. `currentStep` is null while stopped. */
export function useSequencer({ pattern, bpm, onPadPlayed }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(null)

  // Lets the running scheduler read the newest values without restarting.
  const latest = useRef({ pattern, bpm, onPadPlayed })
  useEffect(() => {
    latest.current = { pattern, bpm, onPadPlayed }
  })

  useEffect(() => {
    if (!isPlaying) return

    const engine = getEngine()
    const visualTimers = new Set()

    const scheduler = createScheduler({
      getTime: engine.getTime,
      getBpm: () => latest.current.bpm,
      onStep(step, when) {
        const padIds = getPadIdsAtStep(latest.current.pattern, step)
        padIds.forEach((padId) => engine.play(padId, { when }))

        // Steps arrive early, so the screen waits until the sound is heard.
        const delay = (when - engine.getTime()) * 1000
        const timer = setTimeout(() => {
          visualTimers.delete(timer)
          setCurrentStep(step)
          padIds.forEach((padId) => latest.current.onPadPlayed(padId))
        }, delay)
        visualTimers.add(timer)
      },
    })

    engine.resume()
    scheduler.start()

    return () => {
      scheduler.stop()
      engine.cancelScheduled()
      visualTimers.forEach(clearTimeout)
      setCurrentStep(null)
    }
  }, [isPlaying])

  return {
    isPlaying,
    currentStep,
    play: () => setIsPlaying(true),
    stop: () => setIsPlaying(false),
  }
}
