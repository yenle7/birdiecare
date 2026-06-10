import StepShell from './StepShell'

type B12StepProps = {
  currentStep: number
  totalSteps: number
  value: boolean | null
  onChange: (v: boolean | null) => void
  onNext: () => void
  onBack: () => void
}

type B12Option = {
  value: boolean | null
  label: string
}

const OPTIONS: B12Option[] = [
  { value: true, label: 'Yes — my prenatal has B12' },
  { value: true, label: 'Yes — I take a separate B12' },
  { value: null, label: 'No / Not sure' },
]

export default function B12Step({
  currentStep,
  totalSteps,
  value,
  onChange,
  onNext,
  onBack,
}: B12StepProps) {
  // Must select one option before continuing
  const isSelected = value !== undefined

  return (
    <StepShell
      currentStep={currentStep}
      totalSteps={totalSteps}
      question="Do you take a B12 supplement?"
      hint="B12 is found only in animal foods. A supplement or prenatal with B12 is essential during vegan pregnancy."
      onBack={onBack}
      onNext={onNext}
      nextLabel="Go to my dashboard →"
      nextDisabled={!isSelected}
    >
      <div className="flex flex-col gap-3">
        {OPTIONS.map((opt, i) => {
          // "Yes" options both set supplement_b12 = true, but label differs
          const isActive = i < 2 ? value === true : value === null && i === 2

          return (
            <button
              key={i}
              type="button"
              onClick={() => onChange(opt.value)}
              aria-pressed={isActive}
              className={[
                'w-full min-h-[56px] px-5 rounded-2xl border text-left font-sans text-base transition-colors',
                'focus-visible:outline-2 focus-visible:outline-coral focus-visible:outline-offset-2',
                isActive
                  ? 'border-coral bg-coral/5 text-ink'
                  : 'border-ink-5 bg-transparent text-ink-2',
              ].join(' ')}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </StepShell>
  )
}
