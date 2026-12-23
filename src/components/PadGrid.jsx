import './PadGrid.css'

/** `hits` counts how many times each pad was played, by pad id. */
function PadGrid({ pads, hits, isAssigning, onHit }) {
  return (
    <div className={isAssigning ? 'pad-grid pad-grid-assigning' : 'pad-grid'}>
      {pads.map((pad) => (
        <button
          key={pad.id}
          type="button"
          className="pad"
          aria-label={`Pad ${pad.number}: ${pad.soundName ?? 'vazio'}, tecla ${pad.key}`}
          onPointerDown={(event) => {
            if (event.button === 0) onHit(pad.id)
          }}
          onClick={(event) => {
            // detail is 0 when the click came from Enter or Space, not a pointer.
            if (event.detail === 0) onHit(pad.id)
          }}
        >
          {/* A new key recreates the element, which restarts its animation. */}
          {hits[pad.id] && <span key={hits[pad.id]} className="pad-glow" />}
          <span className="pad-number">{pad.number}</span>
          <span className="pad-key">{pad.key}</span>
          <span className="pad-sound">{pad.soundName}</span>
        </button>
      ))}
    </div>
  )
}

export default PadGrid
