import StepShell from './StepShell'
import NumberStepper from '../primitives/NumberStepper'

type AgeStepProps = {
  currentStep: number
  totalSteps: number
  age: number
  onChange: (v: number) => void
  onNext: () => void
  onBack: () => void
}

const AGE_MIN = 16
const AGE_MAX = 55
const WARN_BELOW = 16
const WARN_ABOVE = 55

export default function AgeStep({
  currentStep,
  totalSteps,
  age,
  onChange,
  onNext,
  onBack,
}: AgeStepProps) {
  // Warn outside range but don't block (per spec)
  const isOutsideTypical = age < WARN_BELOW || age > WARN_ABOVE

  return (
    <StepShell
      currentStep={currentStep}
      totalSteps={totalSteps}
      question="How old are you?"
      hint="Affects calcium targets for women under 19."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={false}  // age step never blocks — warn only
    >
      <div className="flex flex-col gap-6">
        <NumberStepper
          label="age"
          value={age}
          onChange={onChange}
          min={AGE_MIN}
          max={AGE_MAX}
          step={1}
        />

        {isOutsideTypical && (
          <p className="text-[13px] text-ink-3 text-center">
            That&apos;s outside the typical range — nutrient targets may be less accurate. You can continue.
          </p>
        )}
      </div>
    </StepShell>
  )
}
