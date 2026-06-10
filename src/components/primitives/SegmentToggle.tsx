type SegmentToggleProps<T extends string> = {
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  label: string
}

export default function SegmentToggle<T extends string>({
  options,
  value,
  onChange,
  label,
}: SegmentToggleProps<T>) {
  return (
    <div
      className="inline-flex rounded-pill border border-ink-5 overflow-hidden"
      role="group"
      aria-label={label}
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          aria-pressed={opt.value === value}
          className={[
            'min-h-[44px] px-6 text-sm font-sans font-medium transition-colors',
            opt.value === value
              ? 'bg-coral text-cream'
              : 'bg-transparent text-ink-3',
          ].join(' ')}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
