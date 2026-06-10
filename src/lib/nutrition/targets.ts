import type { OnboardingInputs, NutrientTargets } from '../../types'

// TODO(Phase 3a): Replace this stub with the real computeTargets() implementation.
// The real implementation lives at plan.md §Nutrition calculation logic.
// It uses: pre/current weight, height, age, activity_level, due_date, diet_flags.
// Sources: NIH ODS DRI tables, DGA 2020-2025, IOM 2002 EER formula (PMC6413112).

/**
 * computeTargets — stub implementation returning NIH ODS base values.
 *
 * All values are hardcoded to the non-personalized NIH ODS RDA/AI for
 * pregnant women aged 19–50. No personalization for weight, height, trimester,
 * activity level, or dietary restrictions.
 *
 * Replace entirely in Phase 3a with the formula from plan.md.
 */
export function computeTargets(_inputs: OnboardingInputs): NutrientTargets {
  // NIH ODS base values for pregnancy (19–50 yr) — no personalization
  // Sources:
  //   folate: 600 mcg RDA — NIH ODS
  //   iron: 27 mg RDA — NIH ODS
  //   iodine: 220 mcg RDA — NIH ODS
  //   choline: 450 mg AI — NIH ODS
  //   calcium: 1000 mg RDA — NIH ODS
  //   vitamin D: 600 IU RDA — NIH ODS 2011+
  //   DHA: 200 mg AI — DGA 2020-2025 p.116
  //   fiber: 28 g AI — NIH ODS / DGA p.114
  //   protein: 71 g RDA — NIH ODS (T2/T3 floor)
  //   eer_kcal: 2000 kcal placeholder — not yet computed
  return {
    folate_mcg: 600,
    iron_mg: 27,
    iodine_mcg: 220,
    choline_mg: 450,
    calcium_mg: 1000,
    vitamin_d_iu: 600,
    dha_mg: 200,
    fiber_g: 28,
    protein_g: 71,
    eer_kcal: 2000, // TODO(Phase 3a): replace with EER formula result
  }
}
