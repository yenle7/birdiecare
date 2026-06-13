import type { Tap, Food, NutrientTargets, DailyTotals, NutrientKey } from '../../types'

export const NUTRIENT_KEYS: NutrientKey[] = [
  'folate_mcg',
  'iron_mg',
  'iodine_mcg',
  'choline_mg',
  'calcium_mg',
  'vitamin_d_iu',
  'dha_mg',
  'fiber_g',
  'protein_g',
]

/** Sum raw nutrient amounts across all taps for the day. */
export function computeDailyTotals(
  taps: Tap[],
  foodMap: Record<string, Food>,
): DailyTotals {
  const totals: DailyTotals = {
    folate_mcg: 0, iron_mg: 0, iodine_mcg: 0, choline_mg: 0,
    calcium_mg: 0, vitamin_d_iu: 0, dha_mg: 0, fiber_g: 0, protein_g: 0,
  }

  for (const tap of taps) {
    const food = foodMap[tap.food_id]
    if (!food) continue
    for (const key of NUTRIENT_KEYS) {
      totals[key] += food.nutrients[key] * tap.servings
    }
  }

  return totals
}

/**
 * computeRingFills — returns 0.0–1.2+ fill fraction for each nutrient ring.
 * Values above 1.0 mean the target is met; above 1.2 can trigger the amber
 * over-target indicator on the ring.
 */
export function computeRingFills(
  totals: DailyTotals,
  targets: NutrientTargets,
): Record<NutrientKey, number> {
  const fills = {} as Record<NutrientKey, number>
  for (const key of NUTRIENT_KEYS) {
    const target = targets[key]
    fills[key] = target > 0 ? totals[key] / target : 0
  }
  return fills
}
