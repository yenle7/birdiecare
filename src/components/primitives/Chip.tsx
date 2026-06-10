import type { ReactNode } from 'react'

type ChipProps = {
  selected: boolean
  onToggle: () => void
  children: ReactNode
  /** aria-label override — defaults to children text */
  label?: string
}

export default function Chip({ selected, onToggle, children, label }: ChipProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      aria-label={label}
      onClick={onToggle}
      className={[
        'min-h-[44px] px-4 rounded-pill border font-sans text-sm font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-coral focus-visible:outline-offset-2',
        selected
          ? 'border-coral bg-coral text-cream'
          : 'border-ink-5 bg-transparent text-ink-2',
      ].join(' ')}
    >
      {children}
    </button>
  )
}
