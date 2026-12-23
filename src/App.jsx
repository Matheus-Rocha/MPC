import { useState } from 'react'
import { getEngine } from './audio/index.js'
import PadGrid from './components/PadGrid.jsx'
import { PADS } from './pads.js'

function App() {
  const [hits, setHits] = useState({})

  function hitPad(id) {
    getEngine().play(id)
    setHits((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  }

  return (
    <main>
      <h1>Sequenciador de Beats</h1>
      <PadGrid pads={PADS} hits={hits} onHit={hitPad} />
    </main>
  )
}

export default App
