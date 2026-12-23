import { useRef, useState } from 'react'
import { getEngine } from '../audio/index.js'
import { formatSeconds } from '../format.js'
import './SampleLoader.css'

function SampleLoader({ sample, onLoad }) {
  const [status, setStatus] = useState('idle')
  const latestFile = useRef(null)

  async function handleFileChange(event) {
    const [file] = event.target.files
    // Lets the user pick the same file again later.
    event.target.value = ''
    if (!file) return

    latestFile.current = file
    setStatus('loading')
    try {
      const audio = await getEngine().decode(await file.arrayBuffer())
      // Skips this result if another file was chosen in the meantime.
      if (latestFile.current !== file) return
      onLoad({ name: file.name, ...audio })
      setStatus('idle')
    } catch {
      if (latestFile.current === file) setStatus('error')
    }
  }

  return (
    <section className="sample-loader" aria-label="Sample">
      <label className="button sample-button">
        Abrir áudio
        <input type="file" accept="audio/*" onChange={handleFileChange} />
      </label>
      <span role="status">
        {status === 'loading' && 'Carregando…'}
        {status === 'error' && 'Não foi possível abrir este arquivo. Tente um MP3 ou WAV.'}
        {status === 'idle' && sample && `${sample.name} (${formatSeconds(sample.duration)})`}
      </span>
    </section>
  )
}

export default SampleLoader
