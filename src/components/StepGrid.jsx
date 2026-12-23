import { isStepOn, STEP_COUNT } from '../pattern.js'
import './StepGrid.css'

const STEPS = Array.from({ length: STEP_COUNT }, (_, step) => step)

function StepGrid({ pads, pattern, currentStep, onToggle }) {
  return (
    <div className="step-grid">
      {pads.map((pad) => (
        <div key={pad.id} className="step-row" role="group" aria-label={pad.soundName}>
          <span className="step-name">{pad.soundName}</span>
          {STEPS.map((step) => (
            <button
              key={step}
              type="button"
              className={step === currentStep ? 'step step-current' : 'step'}
              aria-label={`Passo ${step + 1}`}
              aria-pressed={isStepOn(pattern, pad.id, step)}
              onClick={() => onToggle(pad.id, step)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default StepGrid
