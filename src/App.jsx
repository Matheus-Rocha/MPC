import { useCallback, useEffect, useState } from 'react'
import { getEngine } from './audio/index.js'
import PadGrid from './components/PadGrid.jsx'
import SampleLoader from './components/SampleLoader.jsx'
import StepGrid from './components/StepGrid.jsx'
import Transport from './components/Transport.jsx'
import { getPadIdFromKeyEvent, PADS } from './pads.js'
import { toggleStep } from './pattern.js'
import { useSequencer } from './useSequencer.js'

const DEFAULT_BPM = 90

const PADS_WITH_SOUND = PADS.filter((pad) => pad.soundName)

function App() {
  const [hits, setHits] = useState({})
  const [pattern, setPattern] = useState({})
  const [bpm, setBpm] = useState(DEFAULT_BPM)
  const [sample, setSample] = useState(null)

  const lightPad = useCallback((id) => {
    setHits((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  }, [])

  const hitPad = useCallback(
    (id) => {
      getEngine().play(id)
      lightPad(id)
    },
    [lightPad],
  )

  const sequencer = useSequencer({ pattern, bpm, onPadPlayed: lightPad })

  // Also silences long sounds played by hand, when the sequencer is stopped.
  function stopEverything() {
    sequencer.stop()
    getEngine().stopAll()
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const padId = getPadIdFromKeyEvent(event)
      if (padId) hitPad(padId)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [hitPad])

  return (
    <main>
      <h1>Sequenciador de Beats</h1>
      <Transport
        isPlaying={sequencer.isPlaying}
        bpm={bpm}
        onPlay={sequencer.play}
        onStop={stopEverything}
        onBpmChange={setBpm}
      />
      <StepGrid
        pads={PADS_WITH_SOUND}
        pattern={pattern}
        currentStep={sequencer.currentStep}
        onToggle={(padId, step) =>
          setPattern((current) => toggleStep(current, padId, step))
        }
      />
      <SampleLoader sample={sample} onLoad={setSample} />
      <PadGrid pads={PADS} hits={hits} onHit={hitPad} />
    </main>
  )
}

export default App
