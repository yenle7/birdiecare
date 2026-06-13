import { useState } from 'react'

type B12BadgeProps = {
  supplementB12: boolean | null
}

export default function B12Badge({ supplementB12 }: B12BadgeProps) {
  const [expanded, setExpanded] = useState(false)
  const confirmed = supplementB12 === true

  return (
    <div className="px-5 pb-2">
      <button
        type="button"
        onClick={() => { if (!confirmed) setExpanded(e => !e) }}
        aria-expanded={!confirmed ? expanded : undefined}
        className={[
          'w-full flex items-center gap-2 h-11 px-4 rounded-pill',
          'font-sans text-[13px] font-medium transition-colors',
          'focus-visible:outline-2 focus-visible:outline-offset-2',
          confirmed
            ? 'bg-[#E3F4EE] text-[#1D6B50] focus-visible:outline-teal'
            : 'bg-[#FEF3E2] text-[#7A4A00] focus-visible:outline-amber',
        ].join(' ')}
      >
        <span aria-hidden="true">{confirmed ? '✓' : '⚠'}</span>
        <span>{confirmed ? 'B12 supplement confirmed' : 'B12: supplement recommended'}</span>
      </button>

      {!confirmed && expanded && (
        <p className="mt-2 px-4 text-[13px] text-ink-2 leading-relaxed">
          B12 is found only in animal foods. A supplement or B12-containing prenatal
          is essential during vegan pregnancy — confirm with your provider.
        </p>
      )}
    </div>
  )
}
