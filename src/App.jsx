import { getEngine } from './audio/index.js'

const SOUNDS = [
  { id: 'kick', label: 'Bumbo' },
  { id: 'snare', label: 'Caixa' },
  { id: 'hihat', label: 'Hi-hat' },
]

function App() {
  return (
    <main>
      <h1>Sequenciador de Beats</h1>
      {SOUNDS.map(({ id, label }) => (
        <button key={id} type="button" onClick={() => getEngine().play(id)}>
          {label}
        </button>
      ))}
    </main>
  )
}

export default App
