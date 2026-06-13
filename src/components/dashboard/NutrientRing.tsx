import RingProgress from '../primitives/RingProgress'
import type { NutrientKey, NutrientTargets } from '../../types'

const DISPLAY: Record<NutrientKey, { label: string; unit: string; short: string }> = {
  folate_mcg:   { label: 'Folate',    unit: 'mcg', short: 'Folate' },
  iron_mg:      { label: 'Iron',      unit: 'mg',  short: 'Iron' },
  iodine_mcg:   { label: 'Iodine',    unit: 'mcg', short: 'Iodine' },
  choline_mg:   { label: 'Choline',   unit: 'mg',  short: 'Choline' },
  calcium_mg:   { label: 'Calcium',   unit: 'mg',  short: 'Calcium' },
  vitamin_d_iu: { label: 'Vitamin D', unit: 'IU',  short: 'Vit D' },
  dha_mg:       { label: 'DHA',       unit: 'mg',  short: 'DHA' },
  fiber_g:      { label: 'Fiber',     unit: 'g',   short: 'Fiber' },
  protein_g:    { label: 'Protein',   unit: 'g',   short: 'Protein' },
}

type NutrientRingProps = {
  nutrientKey: NutrientKey
  fill: number
  targets: NutrientTargets
  size: 'large' | 'small'
  priority?: boolean
}

export default function NutrientRing({ nutrientKey, fill, targets, size, priority = false }: NutrientRingProps) {
  const { label, unit, short } = DISPLAY[nutrientKey]
  const px = size === 'large' ? 88 as const : 56 as const
  const pct = Math.round(fill * 100)
  const target = targets[nutrientKey]
  const ariaLabel = `${label}: ${pct}% of daily target (${Math.round(fill * target)} of ${target} ${unit})`

  return (
    <div
      className="flex flex-col items-center gap-1"
      role="img"
      aria-label={ariaLabel}
    >
      <RingProgress fill={fill} size={px} priority={priority} />
      <span
        className={[
          'font-sans font-medium text-ink-2 leading-none',
          size === 'large' ? 'text-[11px]' : 'text-[10px]',
        ].join(' ')}
      >
        {size === 'large' ? label : short}
      </span>
      <span
        className={[
          'font-sans text-ink-3 leading-none',
          size === 'large' ? 'text-[13px]' : 'text-[11px]',
        ].join(' ')}
        aria-hidden="true"
      >
        {pct}%
      </span>
    </div>
  )
}
