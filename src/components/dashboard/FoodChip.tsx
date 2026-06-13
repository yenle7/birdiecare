import type { Food } from '../../types'

type FoodChipProps = {
  food: Food
  isNeeded: boolean
  isTapped: boolean
  onTap: () => void
}

export default function FoodChip({ food, isNeeded, isTapped, onTap }: FoodChipProps) {
  return (
    <button
      type="button"
      onClick={onTap}
      aria-pressed={isTapped}
      aria-label={`${food.label}${isTapped ? ', already logged today' : ''}`}
      className={[
        'flex-shrink-0 flex items-center gap-1.5 h-11 px-3.5 rounded-pill',
        'font-sans text-[13px] font-medium transition-all active:scale-95',
        'focus-visible:outline-2 focus-visible:outline-coral focus-visible:outline-offset-2',
        isTapped
          ? 'bg-ink-5 text-ink-3 border border-ink-5'
          : isNeeded
            ? 'bg-sand text-ink-2 border border-coral'
            : 'bg-sand text-ink-2 border border-ink-5',
      ].join(' ')}
    >
      <span aria-hidden="true">{isTapped ? '✓' : food.emoji}</span>
      <span>{food.label}</span>
    </button>
  )
}
