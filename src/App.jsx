import { useCallback, useEffect, useState } from 'react'
import './App.css'
import { chopChannels } from './audio/chop.js'
import { getEngine } from './audio/index.js'
import ChopEditor from './components/ChopEditor.jsx'
import PadGrid from './components/PadGrid.jsx'
import SampleLoader from './components/SampleLoader.jsx'
import StepGrid from './components/StepGrid.jsx'
import Transport from './components/Transport.jsx'
import { getPadIdFromKeyEvent, INITIAL_SOUND_NAMES, PADS } from './pads.js'
import { toggleStep } from './pattern.js'
import { useSequencer } from './useSequencer.js'

const DEFAULT_BPM = 90
const PREVIEW_ID = 'preview'

function App() {
  const [hits, setHits] = useState({})
  const [pattern, setPattern] = useState({})
  const [bpm, setBpm] = useState(DEFAULT_BPM)
  const [soundNames, setSoundNames] = useState(INITIAL_SOUND_NAMES)
  const [sample, setSample] = useState(null)
  const [selection, setSelection] = useState(null)
  // While true, the next pad hit receives the selected part of the sample.
  const [isAssigning, setIsAssigning] = useState(false)

  const pads = PADS.map((pad) => ({ ...pad, soundName: soundNames[pad.id] ?? null }))
  const padsWithSound = pads
    .filter((pad) => pad.soundName)
    .sort((a, b) => a.number - b.number)

  const lightPad = useCallback((id) => {
    setHits((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  }, [])

  const loadChop = useCallback(
    (id) => {
      const chop = chopChannels(sample.channels, sample.sampleRate, selection)
      getEngine().loadSample(id, chop)
    },
    [sample, selection],
  )

  const hitPad = useCallback(
    (id) => {
      if (isAssigning) {
        loadChop(id)
        const { number } = PADS.find((pad) => pad.id === id)
        setSoundNames((current) => ({ ...current, [id]: `Chop ${number}` }))
        setIsAssigning(false)
      }
      getEngine().play(id)
      lightPad(id)
    },
    [isAssigning, loadChop, lightPad],
  )

  const sequencer = useSequencer({ pattern, bpm, onPadPlayed: lightPad })

  // Also silences long sounds played by hand, when the sequencer is stopped.
  function stopEverything() {
    sequencer.stop()
    getEngine().stopAll()
  }

  function openSample(newSample) {
    setSample(newSample)
    setSelection({ start: 0, end: newSample.duration })
    setIsAssigning(false)
  }

  function previewSelection() {
    loadChop(PREVIEW_ID)
    getEngine().play(PREVIEW_ID)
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
    <main className="machine">
      <h1 className="machine-title">Sequenciador de Beats</h1>
      <div className="machine-top">
        <div className="machine-controls">
          <Transport
            isPlaying={sequencer.isPlaying}
            bpm={bpm}
            onPlay={sequencer.play}
            onStop={stopEverything}
            onBpmChange={setBpm}
          />
          <SampleLoader sample={sample} onLoad={openSample} />
          {sample ? (
            <ChopEditor
              sample={sample}
              selection={selection}
              isAssigning={isAssigning}
              onSelectionChange={setSelection}
              onPreview={previewSelection}
              onToggleAssigning={() => setIsAssigning((current) => !current)}
            />
          ) : (
            <p className="machine-lcd-empty">Abra um áudio para recortar trechos.</p>
          )}
        </div>
        <PadGrid pads={pads} hits={hits} isAssigning={isAssigning} onHit={hitPad} />
      </div>
      <StepGrid
        pads={padsWithSound}
        pattern={pattern}
        currentStep={sequencer.currentStep}
        onToggle={(padId, step) =>
          setPattern((current) => toggleStep(current, padId, step))
        }
      />
    </main>
  )
}

export default App
