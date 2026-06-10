import { useState } from 'react'
import StepShell from './StepShell'
import NumberStepper from '../primitives/NumberStepper'
import SegmentToggle from '../primitives/SegmentToggle'

type HeightStepProps = {
  currentStep: number
  totalSteps: number
  heightIn: number
  onChange: (v: number) => void
  onNext: () => void
  onBack: () => void
}

type Unit = 'imperial' | 'metric'

// Validation: 48–84 inches (4ft – 7ft)
const IN_MIN = 48
const IN_MAX = 84

function inToCm(inches: number) { return Math.round(inches * 2.54) }
function cmToIn(cm: number) { return Math.round(cm / 2.54) }

function inToFtIn(inches: number): { ft: number; in: number } {
  return { ft: Math.floor(inches / 12), in: inches % 12 }
}

export default function HeightStep({
  currentStep,
  totalSteps,
  heightIn,
  onChange,
  onNext,
  onBack,
}: HeightStepProps) {
  const [unit, setUnit] = useState<Unit>('imperial')
  const { ft, in: inches } = inToFtIn(heightIn)
  const cm = inToCm(heightIn)

  const isValid = heightIn >= IN_MIN && heightIn <= IN_MAX

  function handleFtChange(newFt: number) {
    const total = newFt * 12 + inches
    onChange(Math.max(IN_MIN, Math.min(IN_MAX, total)))
  }

  function handleInChange(newIn: number) {
    const total = ft * 12 + newIn
    onChange(Math.max(IN_MIN, Math.min(IN_MAX, total)))
  }

  function handleCmChange(newCm: number) {
    const inVal = cmToIn(newCm)
    onChange(Math.max(IN_MIN, Math.min(IN_MAX, inVal)))
  }

  return (
    <StepShell
      currentStep={currentStep}
      totalSteps={totalSteps}
      question="How tall are you?"
      hint="Used to calculate your energy needs."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={!isValid}
    >
      <div className="flex flex-col gap-6">
        {unit === 'imperial' ? (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <p className="text-[13px] text-ink-3 text-center uppercase tracking-wide font-medium">Feet</p>
              <NumberStepper
                label="feet"
                value={ft}
                onChange={handleFtChange}
                min={4}
                max={7}
                step={1}
              />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[13px] text-ink-3 text-center uppercase tracking-wide font-medium">Inches</p>
              <NumberStepper
                label="inches"
                value={inches}
                onChange={handleInChange}
                min={0}
                max={11}
                step={1}
              />
            </div>
          </div>
        ) : (
          <NumberStepper
            label="height in centimetres"
            value={cm}
            onChange={handleCmChange}
            min={inToCm(IN_MIN)}
            max={inToCm(IN_MAX)}
            step={1}
          />
        )}

        {/* Unit toggle */}
        <div className="flex justify-center">
          <SegmentToggle
            label="Height unit"
            options={[
              { value: 'imperial' as Unit, label: 'ft / in' },
              { value: 'metric' as Unit, label: 'cm' },
            ]}
            value={unit}
            onChange={setUnit}
          />
        </div>

        {!isValid && (
          <p className="text-[13px] text-ink-3 text-center">
            Height must be between {IN_MIN / 12}&apos;0&quot; and {Math.floor(IN_MAX / 12)}&apos;{IN_MAX % 12}&quot;
          </p>
        )}
      </div>
    </StepShell>
  )
}
