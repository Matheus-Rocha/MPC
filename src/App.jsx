import { useCallback, useEffect, useState } from 'react'
import { getEngine } from './audio/index.js'
import PadGrid from './components/PadGrid.jsx'
import { getPadIdFromKeyEvent, PADS } from './pads.js'

function App() {
  const [hits, setHits] = useState({})

  const hitPad = useCallback((id) => {
    getEngine().play(id)
    setHits((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  }, [])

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
      <PadGrid pads={PADS} hits={hits} onHit={hitPad} />
    </main>
  )
}

export default App
