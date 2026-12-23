import { useEffect, useRef } from 'react'
import { getPeaks } from '../audio/waveform.js'
import './Waveform.css'

const WAVE_COLOR = '#1f3322'

function drawWaveform(canvas, channels) {
  // Screens with high pixel density need a larger canvas to look sharp.
  const width = Math.round(canvas.clientWidth * window.devicePixelRatio)
  const height = Math.round(canvas.clientHeight * window.devicePixelRatio)
  canvas.width = width
  canvas.height = height

  const drawing = canvas.getContext('2d')
  drawing.fillStyle = WAVE_COLOR
  const middle = height / 2
  getPeaks(channels, width).forEach(({ min, max }, column) => {
    const top = middle - max * middle
    const barHeight = Math.max((max - min) * middle, 1)
    drawing.fillRect(column, top, 1, barHeight)
  })
}

function Waveform({ buffer, label }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) =>
      buffer.getChannelData(channel),
    )

    // Runs once right away, and again whenever the canvas changes size.
    const observer = new ResizeObserver(() => drawWaveform(canvas, channels))
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [buffer])

  return <canvas ref={canvasRef} className="waveform" role="img" aria-label={label} />
}

export default Waveform
