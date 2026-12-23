import './Transport.css'

const MIN_BPM = 60
const MAX_BPM = 180

function Transport({ isPlaying, bpm, onPlay, onStop, onBpmChange }) {
  return (
    <div className="transport">
      <button type="button" className="button" onClick={onPlay} disabled={isPlaying}>
        Play
      </button>
      <button type="button" className="button" onClick={onStop}>
        Stop
      </button>
      <label className="transport-bpm">
        <span>{bpm} BPM</span>
        <input
          type="range"
          min={MIN_BPM}
          max={MAX_BPM}
          value={bpm}
          onChange={(event) => onBpmChange(Number(event.target.value))}
        />
      </label>
    </div>
  )
}

export default Transport
