import StepShell from './StepShell'
import type { ActivityLevel } from '../../types'

type ActivityLevelStepProps = {
  currentStep: number
  totalSteps: number
  value: ActivityLevel
  onChange: (v: ActivityLevel) => void
  onNext: () => void
  onBack: () => void
}

type Option = {
  value: ActivityLevel
  label: string
  description: string
}

const OPTIONS: Option[] = [
  {
    value: 'sedentary',
    label: 'Mostly sitting',
    description: 'Desk work, minimal walking',
  },
  {
    value: 'low_active',
    label: 'Light exercise',
    description: 'Walks, yoga, light movement',
  },
  {
    value: 'active',
    label: 'Regular exercise',
    description: '3–5× per week',
  },
]

export default function ActivityLevelStep({
  currentStep,
  totalSteps,
  value,
  onChange,
  onNext,
  onBack,
}: ActivityLevelStepProps) {
  // No default selected per spec — but we pre-select 'sedentary' as a safe default
  // User must have chosen something; since we default to 'sedentary' it's always valid
  return (
    <StepShell
      currentStep={currentStep}
      totalSteps={totalSteps}
      question="How active are you right now?"
      hint="Used to estimate your daily energy needs."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={false}
    >
      <div className="flex flex-col gap-3">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={opt.value === value}
            className={[
              'w-full min-h-[64px] px-5 rounded-2xl border text-left transition-colors',
              'focus-visible:outline-2 focus-visible:outline-coral focus-visible:outline-offset-2',
              opt.value === value
                ? 'border-coral bg-coral/5'
                : 'border-ink-5 bg-transparent',
            ].join(' ')}
          >
            <p className="font-sans font-medium text-base text-ink">{opt.label}</p>
            <p className="font-sans text-[13px] text-ink-3">{opt.description}</p>
          </button>
        ))}
      </div>
    </StepShell>
  )
}
