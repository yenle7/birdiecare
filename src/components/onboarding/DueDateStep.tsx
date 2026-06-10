import { useState } from 'react'
import StepShell from './StepShell'
import { formatDueDateConfirmation } from '../../lib/date/pregnancyWeek'

type DueDateStepProps = {
  currentStep: number
  totalSteps: number
  value: string          // YYYY-MM-DD
  onChange: (v: string) => void
  onNext: () => void
  onBack: () => void
  canGoBack?: boolean
}

// Validation: due date within ±40 weeks of today
function isValidDueDate(dateStr: string): boolean {
  if (!dateStr) return false
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return false
  const today = new Date()
  const msPerWeek = 7 * 24 * 60 * 60 * 1000
  const diff = date.getTime() - today.getTime()
  return diff > -(40 * msPerWeek) && diff < (42 * msPerWeek)
}

export default function DueDateStep({
  currentStep,
  totalSteps,
  value,
  onChange,
  onNext,
  onBack,
  canGoBack = true,
}: DueDateStepProps) {
  const [touched, setTouched] = useState(false)
  const valid = isValidDueDate(value)

  const confirmation =
    valid && value
      ? formatDueDateConfirmation(new Date(value + 'T12:00:00'))
      : null

  // min: 40 weeks ago (very postpartum edge), max: 42 weeks from now
  const today = new Date()
  const minDate = new Date(today)
  minDate.setDate(minDate.getDate() - 280)
  const maxDate = new Date(today)
  maxDate.setDate(maxDate.getDate() + 294)

  return (
    <StepShell
      currentStep={currentStep}
      totalSteps={totalSteps}
      question="When is your baby due?"
      hint="You can always update this later."
      canGoBack={canGoBack}
      onBack={onBack}
      onNext={onNext}
      nextDisabled={!valid}
    >
      <div className="flex flex-col gap-3">
        <input
          type="date"
          value={value}
          min={minDate.toISOString().split('T')[0]}
          max={maxDate.toISOString().split('T')[0]}
          onChange={(e) => {
            setTouched(true)
            onChange(e.target.value)
          }}
          className={[
            'h-[60px] w-full px-4 rounded-xl bg-cream border font-sans text-base text-ink',
            'outline-none focus:border-coral transition-colors',
            touched && !valid ? 'border-coral' : 'border-ink-5',
          ].join(' ')}
          aria-label="Due date"
        />

        {/* Inline week/trimester confirmation */}
        {confirmation && (
          <p className="text-[13px] text-coral">{confirmation}</p>
        )}

        {/* Out-of-range error */}
        {touched && !valid && value && (
          <p className="text-[13px] text-ink-3">
            That date is outside the expected range — double-check and try again.
          </p>
        )}
      </div>
    </StepShell>
  )
}
