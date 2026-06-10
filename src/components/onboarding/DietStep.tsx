import StepShell from './StepShell'
import Chip from '../primitives/Chip'
import type { DietFlag } from '../../types'

type DietStepProps = {
  currentStep: number
  totalSteps: number
  flags: DietFlag[]
  onChange: (flags: DietFlag[]) => void
  onNext: () => void
  onBack: () => void
}

type DietOption = {
  value: DietFlag | 'none'
  label: string
}

const OPTIONS: DietOption[] = [
  { value: 'none', label: 'None' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'dairy_free', label: 'Dairy-free' },
  { value: 'gluten_free', label: 'Gluten-free' },
  { value: 'nut_allergy', label: 'Nut allergy' },
]

export default function DietStep({
  currentStep,
  totalSteps,
  flags,
  onChange,
  onNext,
  onBack,
}: DietStepProps) {
  const isNone = flags.length === 0

  function toggle(value: DietFlag | 'none') {
    if (value === 'none') {
      // None deselects everything
      onChange([])
      return
    }
    // Selecting a restriction deselects "None" implicitly
    if (flags.includes(value)) {
      onChange(flags.filter(f => f !== value))
    } else {
      onChange([...flags, value])
    }
  }

  return (
    <StepShell
      currentStep={currentStep}
      totalSteps={totalSteps}
      question="Any dietary restrictions?"
      hint="We'll filter your food list and adjust some nutrient targets."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={false}  // always valid (None is a valid choice)
    >
      <div className="flex flex-wrap gap-3">
        {OPTIONS.map((opt) => (
          <Chip
            key={opt.value}
            selected={opt.value === 'none' ? isNone : flags.includes(opt.value as DietFlag)}
            onToggle={() => toggle(opt.value)}
            label={opt.label}
          >
            {opt.label}
          </Chip>
        ))}
      </div>
    </StepShell>
  )
}
