type NumberStepperProps = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Format the displayed value — defaults to String(value) */
  format?: (value: number) => string
  label: string
}

export default function NumberStepper({
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
  format,
  label,
}: NumberStepperProps) {
  function decrement() {
    const next = Math.max(min, value - step)
    if (next !== value) onChange(next)
  }

  function increment() {
    const next = Math.min(max, value + step)
    if (next !== value) onChange(next)
  }

  const displayValue = format ? format(value) : String(value)

  return (
    <div className="flex items-center justify-center gap-8" role="group" aria-label={label}>
      <button
        type="button"
        onClick={decrement}
        disabled={value <= min}
        aria-label={`Decrease ${label}`}
        className="w-14 h-14 flex items-center justify-center rounded-full border border-ink-5 text-ink-2 text-2xl disabled:opacity-30 transition-opacity active:scale-95"
      >
        −
      </button>

      <span
        className="font-display text-[48px] text-ink min-w-[3ch] text-center leading-none"
        aria-live="polite"
        aria-label={`${label}: ${displayValue}`}
      >
        {displayValue}
      </span>

      <button
        type="button"
        onClick={increment}
        disabled={value >= max}
        aria-label={`Increase ${label}`}
        className="w-14 h-14 flex items-center justify-center rounded-full border border-ink-5 text-ink-2 text-2xl disabled:opacity-30 transition-opacity active:scale-95"
      >
        +
      </button>
    </div>
  )
}
