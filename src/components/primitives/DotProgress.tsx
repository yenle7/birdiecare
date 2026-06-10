type DotProgressProps = {
  current: number  // 1-indexed
  total: number
}

export default function DotProgress({ current, total }: DotProgressProps) {
  return (
    <div
      className="flex gap-2"
      role="progressbar"
      aria-valuenow={current}
      aria-valuemax={total}
      aria-label="Onboarding progress"
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={[
            'w-2 h-2 rounded-full transition-colors',
            i < current ? 'bg-coral' : 'bg-ink-5',
          ].join(' ')}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
