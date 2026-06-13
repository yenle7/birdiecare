import FoodChip from './FoodChip'
import type { Food, NutrientKey, NutrientTargets } from '../../types'
import { NUTRIENT_KEYS } from '../../lib/nutrition/credit'

/** The nutrient this food contributes most toward (highest fill fraction per serving). */
function primaryNutrient(food: Food, targets: NutrientTargets): NutrientKey {
  let best: NutrientKey = 'protein_g'
  let bestScore = 0
  for (const key of NUTRIENT_KEYS) {
    const t = targets[key]
    const score = t > 0 ? food.nutrients[key] / t : 0
    if (score > bestScore) { bestScore = score; best = key }
  }
  return best
}

type FoodStripProps = {
  foods: Food[]
  fills: Record<NutrientKey, number>
  targets: NutrientTargets
  tappedIds: Set<string>
  onTap: (foodId: string) => void
}

export default function FoodStrip({ foods, fills, targets, tappedIds, onTap }: FoodStripProps) {
  const needed = foods.filter(f => {
    const primary = primaryNutrient(f, targets)
    return fills[primary] < 1.0 && !tappedIds.has(f.id)
  })
  const other = foods.filter(f => !needed.includes(f))

  return (
    <div className="flex flex-col gap-0 border-t border-ink-5 pb-safe">
      {/* ── Still needed today ── */}
      <div className="pt-4 pb-3">
        <p className="px-5 mb-3 text-[11px] font-sans font-medium text-ink-3 uppercase tracking-wider">
          {needed.length > 0 ? 'Still needed today' : 'Start here today'}
        </p>
        <div className="px-5 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {needed.length > 0
            ? needed.map(food => (
                <FoodChip
                  key={food.id}
                  food={food}
                  isNeeded
                  isTapped={false}
                  onTap={() => onTap(food.id)}
                />
              ))
            : <p className="text-[13px] text-ink-3 py-2">All rings covered — great day!</p>
          }
        </div>
      </div>

      {/* Hairline */}
      <div className="mx-5 h-px bg-ink-5" />

      {/* ── Other foods ── */}
      <div className="pt-3 pb-4">
        <p className="px-5 mb-3 text-[11px] font-sans font-medium text-ink-3 uppercase tracking-wider">
          {tappedIds.size > 0 ? `Other foods · ${tappedIds.size} logged` : 'Other foods'}
        </p>
        <div className="px-5 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {other.map(food => (
            <FoodChip
              key={food.id}
              food={food}
              isNeeded={false}
              isTapped={tappedIds.has(food.id)}
              onTap={() => onTap(food.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
