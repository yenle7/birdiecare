import NutrientRing from './NutrientRing'
import type { NutrientKey, NutrientTargets } from '../../types'
import { NUTRIENT_KEYS } from '../../lib/nutrition/credit'
import { trimester } from '../../lib/date/pregnancyWeek'

const PRIORITY_NUTRIENTS: Record<1 | 2 | 3, NutrientKey[]> = {
  1: ['folate_mcg', 'iron_mg', 'iodine_mcg'],
  2: ['iron_mg', 'choline_mg', 'calcium_mg'],
  3: ['dha_mg', 'protein_g', 'iron_mg'],
}

type NutrientRingGridProps = {
  fills: Record<NutrientKey, number>
  targets: NutrientTargets
  week: number
  hasTaps: boolean
}

export default function NutrientRingGrid({ fills, targets, week, hasTaps }: NutrientRingGridProps) {
  const t = trimester(week)
  const priorityKeys = PRIORITY_NUTRIENTS[t]
  const secondaryKeys = NUTRIENT_KEYS.filter(k => !priorityKeys.includes(k))

  return (
    <div className="px-5 pt-6 pb-4 flex flex-col gap-5">
      {/* 3 large priority rings */}
      <div className="flex justify-center gap-4">
        {priorityKeys.map(key => (
          <NutrientRing
            key={key}
            nutrientKey={key}
            fill={fills[key]}
            targets={targets}
            size="large"
            priority
          />
        ))}
      </div>

      {/* 2 rows of 3 small secondary rings */}
      <div className="flex flex-col gap-3 opacity-70">
        {[secondaryKeys.slice(0, 3), secondaryKeys.slice(3)].map((row, i) => (
          <div key={i} className="flex justify-center gap-4">
            {row.map(key => (
              <NutrientRing
                key={key}
                nutrientKey={key}
                fill={fills[key]}
                targets={targets}
                size="small"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Day-1 hint — visible until first tap */}
      {!hasTaps && (
        <p className="text-[13px] text-ink-2 text-center">
          Tap a food below to fill your first ring.
        </p>
      )}
    </div>
  )
}
