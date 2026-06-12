import { pregnancyWeek, trimester } from '../date/pregnancyWeek'
import { BASE_TARGETS, PA_COEFFICIENTS, EER_TRIMESTER_DELTA } from '../../data/targets'
import type { OnboardingInputs, NutrientTargets } from '../../types'

/**
 * computeTargets — runs once at onboarding completion; result is stored in
 * profiles.nutrient_targets and never recomputed at render time.
 *
 * Sources:
 *  - EER formula: IOM 2002 via PMC6413112: 354 − (6.91×age) + PA×[(9.36×kg) + (726×m)]
 *  - Protein: PMC6413112: 0.8 g/kg T1 (floor 46g), 1.1 g/kg T2/T3 (floor 71g)
 *  - Base nutrient targets: NIH ODS DRI tables, pregnancy 19–50 yr
 *  - Dietary adjustments: NIH ODS (iron), DGA p.115 (calcium)
 */
export function computeTargets(
  inputs: OnboardingInputs,
  today: Date = new Date(),
): NutrientTargets {
  // Parse ISO date string as local midnight to avoid timezone off-by-one
  const [y, mo, d] = inputs.due_date.split('-').map(Number)
  const dueDate = new Date(y, mo - 1, d)

  const week = pregnancyWeek(dueDate, today)
  const t = trimester(week)

  const pre_kg   = inputs.pre_pregnancy_weight_lb / 2.205
  const curr_kg  = inputs.current_weight_lb / 2.205
  const height_m = inputs.height_in * 0.0254
  const bmi      = pre_kg / (height_m * height_m)
  const pa       = PA_COEFFICIENTS[inputs.activity_level]

  // EER: use current weight for metabolic baseline — PMC6413112
  const eer_base = 354 - (6.91 * inputs.age) + pa * ((9.36 * curr_kg) + (726 * height_m))
  const eer_kcal = Math.round(eer_base + EER_TRIMESTER_DELTA[t])

  // Protein: trimester-specific floors — PMC6413112 Table 2; NIH ODS
  const protein_g =
    t === 1
      ? Math.max(46, Math.round(pre_kg * 0.8))   // 0.8 g/kg, floor at non-pregnant RDA
      : Math.max(71, Math.round(curr_kg * 1.1))  // 1.1 g/kg, floor at pregnancy RDA

  const targets: NutrientTargets = {
    ...BASE_TARGETS,
    // Calcium: higher for adolescents or underweight pre-pregnancy — NIH ODS
    calcium_mg: bmi < 18.5 || inputs.age < 19 ? 1300 : BASE_TARGETS.calcium_mg,
    protein_g,
    eer_kcal,
  }

  // Dietary adjustments
  const isVegan      = inputs.diet_flags.includes('vegan')
  const isVegetarian = inputs.diet_flags.includes('vegetarian')
  const isDairyFree  = inputs.diet_flags.includes('dairy_free')

  // Non-heme iron absorption ~18% vs heme ~38%; NIH ODS recommends 1.8× for plant-based diets
  if (isVegan || isVegetarian) {
    targets.iron_mg = Math.round(targets.iron_mg * 1.8)
  }

  // Dairy elimination removes the largest calcium source; conservative floor — DGA p.115
  if (isVegan || isDairyFree) {
    targets.calcium_mg = Math.max(targets.calcium_mg, 1200)
  }

  return targets
}
