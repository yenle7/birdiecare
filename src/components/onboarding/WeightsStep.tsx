import { useState } from 'react'
import StepShell from './StepShell'
import NumberStepper from '../primitives/NumberStepper'
import SegmentToggle from '../primitives/SegmentToggle'

type WeightsStepProps = {
  currentStep: number
  totalSteps: number
  preLb: number
  currLb: number
  onChangePre: (v: number) => void
  onChangeCurr: (v: number) => void
  onNext: () => void
  onBack: () => void
}

type Unit = 'lb' | 'kg'

const LB_MIN = 80
const LB_MAX = 400

function lbToKg(lb: number) { return Math.round(lb / 2.205 * 10) / 10 }
function kgToLb(kg: number) { return Math.round(kg * 2.205) }

export default function WeightsStep({
  currentStep,
  totalSteps,
  preLb,
  currLb,
  onChangePre,
  onChangeCurr,
  onNext,
  onBack,
}: WeightsStepProps) {
  const [unit, setUnit] = useState<Unit>('lb')

  // Display values in the selected unit
  const preDisplay = unit === 'lb' ? preLb : lbToKg(preLb)
  const currDisplay = unit === 'lb' ? currLb : lbToKg(currLb)

  const displayMin = unit === 'lb' ? LB_MIN : Math.round(LB_MIN / 2.205)
  const displayMax = unit === 'lb' ? LB_MAX : Math.round(LB_MAX / 2.205)
  const displayStep = unit === 'lb' ? 1 : 0.5

  function handlePreChange(display: number) {
    const lb = unit === 'lb' ? display : kgToLb(display)
    onChangePre(Math.max(LB_MIN, Math.min(LB_MAX, lb)))
  }

  function handleCurrChange(display: number) {
    const lb = unit === 'lb' ? display : kgToLb(display)
    onChangeCurr(Math.max(LB_MIN, Math.min(LB_MAX, lb)))
  }

  const isValid = preLb >= LB_MIN && preLb <= LB_MAX && currLb >= LB_MIN && currLb <= LB_MAX

  return (
    <StepShell
      currentStep={currentStep}
      totalSteps={totalSteps}
      question="What are your weights?"
      hint="Pre-pregnancy weight and your current weight."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={!isValid}
    >
      <div className="flex flex-col gap-8">
        {/* Pre-pregnancy weight */}
        <div className="flex flex-col gap-2">
          <p className="text-[13px] text-ink-3 text-center uppercase tracking-wide font-medium">
            Pre-pregnancy weight
          </p>
          <NumberStepper
            label="pre-pregnancy weight"
            value={preDisplay}
            onChange={handlePreChange}
            min={displayMin}
            max={displayMax}
            step={displayStep}
            format={(v) => unit === 'lb' ? `${v}` : `${v}`}
          />
        </div>

        {/* Unit toggle — applies to both */}
        <div className="flex justify-center">
          <SegmentToggle
            label="Weight unit"
            options={[
              { value: 'lb' as Unit, label: 'lb' },
              { value: 'kg' as Unit, label: 'kg' },
            ]}
            value={unit}
            onChange={setUnit}
          />
        </div>

        {/* Current weight */}
        <div className="flex flex-col gap-2">
          <p className="text-[13px] text-ink-3 text-center uppercase tracking-wide font-medium">
            Current weight
          </p>
          <NumberStepper
            label="current weight"
            value={currDisplay}
            onChange={handleCurrChange}
            min={displayMin}
            max={displayMax}
            step={displayStep}
            format={(v) => unit === 'lb' ? `${v}` : `${v}`}
          />
        </div>

        {!isValid && (
          <p className="text-[13px] text-ink-3 text-center">
            Weight must be between {LB_MIN}–{LB_MAX} lb
          </p>
        )}
      </div>
    </StepShell>
  )
}
