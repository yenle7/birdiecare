import type { ReactNode } from 'react'
import DotProgress from '../primitives/DotProgress'
import Button from '../primitives/Button'

type StepShellProps = {
  currentStep: number
  totalSteps: number
  question: ReactNode
  hint?: ReactNode
  canGoBack?: boolean
  onBack?: () => void
  onNext: () => void
  nextLabel?: string
  nextDisabled?: boolean
  children: ReactNode
}

export default function StepShell({
  currentStep,
  totalSteps,
  question,
  hint,
  canGoBack = true,
  onBack,
  onNext,
  nextLabel = 'Continue →',
  nextDisabled = false,
  children,
}: StepShellProps) {
  return (
    <div className="flex flex-col flex-1 px-6 py-8 pb-safe">
      {/* Progress dots */}
      <div className="mb-10">
        <DotProgress current={currentStep} total={totalSteps} />
      </div>

      {/* Question */}
      <h1 className="font-display text-[28px] leading-tight text-ink mb-3">
        {question}
      </h1>

      {/* Hint */}
      {hint && (
        <p className="text-[13px] text-ink-3 mb-6">{hint}</p>
      )}

      {/* Step content */}
      <div className="flex-1 flex flex-col justify-center">
        {children}
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-3 mt-8">
        <Button onClick={onNext} disabled={nextDisabled}>
          {nextLabel}
        </Button>
        {canGoBack && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="h-11 text-[14px] text-ink-3 font-sans"
          >
            ← Back
          </button>
        )}
      </div>
    </div>
  )
}
