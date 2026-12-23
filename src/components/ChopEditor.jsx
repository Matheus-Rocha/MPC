import { useRef } from 'react'
import { formatSeconds } from '../format.js'
import { moveEnd, moveStart, selectRange } from '../selection.js'
import './ChopEditor.css'
import Waveform from './Waveform.jsx'

function ChopEditor({
  sample,
  selection,
  isAssigning,
  onSelectionChange,
  onPreview,
  onToggleAssigning,
}) {
  const { duration } = sample
  // Where the current drag began, in seconds. Null when not dragging.
  const dragStart = useRef(null)

  function getTimeAtPointer(event) {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    return ((event.clientX - left) / width) * duration
  }

  function handlePointerDown(event) {
    if (event.button !== 0) return
    // Keeps receiving the drag even when the pointer leaves the waveform.
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = getTimeAtPointer(event)
  }

  function handlePointerMove(event) {
    if (dragStart.current === null) return
    const range = selectRange(dragStart.current, getTimeAtPointer(event), duration)
    if (range) onSelectionChange(range)
  }

  function endDrag() {
    dragStart.current = null
  }

  return (
    <section className="chop-editor" aria-label="Recorte">
      <div
        className="chop-wave"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <Waveform channels={sample.channels} label={`Forma de onda de ${sample.name}`} />
        <div
          className="chop-selection"
          style={{
            left: `${(selection.start / duration) * 100}%`,
            right: `${(1 - selection.end / duration) * 100}%`,
          }}
        />
      </div>

      <label className="chop-slider">
        <span>Início: {formatSeconds(selection.start)}</span>
        <input
          type="range"
          min={0}
          max={duration}
          step={0.01}
          value={selection.start}
          onChange={(event) =>
            onSelectionChange(moveStart(selection, Number(event.target.value)))
          }
        />
      </label>
      <label className="chop-slider">
        <span>Fim: {formatSeconds(selection.end)}</span>
        <input
          type="range"
          min={0}
          max={duration}
          step={0.01}
          value={selection.end}
          onChange={(event) =>
            onSelectionChange(moveEnd(selection, Number(event.target.value), duration))
          }
        />
      </label>

      <div className="chop-actions">
        <button type="button" className="button" onClick={onPreview}>
          Ouvir trecho
        </button>
        <button type="button" className="button" onClick={onToggleAssigning}>
          {isAssigning ? 'Cancelar' : 'Enviar para um pad'}
        </button>
        <span role="status">{isAssigning && 'Toque no pad que vai receber o trecho.'}</span>
      </div>
    </section>
  )
}

export default ChopEditor
