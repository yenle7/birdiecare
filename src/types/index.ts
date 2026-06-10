// ─────────────────────────────────────────────────────────────
// Nutrient keys — the 9 tracked nutrients
// ─────────────────────────────────────────────────────────────
export type NutrientKey =
  | 'folate_mcg'
  | 'iron_mg'
  | 'iodine_mcg'
  | 'choline_mg'
  | 'calcium_mg'
  | 'vitamin_d_iu'
  | 'dha_mg'
  | 'fiber_g'
  | 'protein_g'

// ─────────────────────────────────────────────────────────────
// NutrientTargets — personalised daily targets stored in profiles.nutrient_targets
// ─────────────────────────────────────────────────────────────
export type NutrientTargets = {
  [K in NutrientKey]: number
} & {
  eer_kcal: number
}

// ─────────────────────────────────────────────────────────────
// Nutrients per serving (raw amounts — NOT fractions of target)
// ─────────────────────────────────────────────────────────────
export type NutrientAmounts = {
  [K in NutrientKey]: number
}

// ─────────────────────────────────────────────────────────────
// Food / Supplement — static TS module shape
// ─────────────────────────────────────────────────────────────
export type FoodSource = 'food' | 'supplement'

export type Food = {
  id: string
  label: string
  emoji: string
  serving_label: string
  source: FoodSource
  nutrients: NutrientAmounts
  /** food_ids to exclude based on diet flags */
  diet_excluded: string[]
}

// ─────────────────────────────────────────────────────────────
// Profile — mirrors the Supabase profiles table row
// ─────────────────────────────────────────────────────────────
export type ActivityLevel = 'sedentary' | 'low_active' | 'active'

export type DietFlag =
  | 'vegan'
  | 'vegetarian'
  | 'dairy_free'
  | 'gluten_free'
  | 'nut_allergy'

export type Profile = {
  id: string
  email: string
  due_date: string            // ISO date string YYYY-MM-DD
  pre_pregnancy_weight_lb: number
  current_weight_lb: number
  height_in: number
  age: number
  activity_level: ActivityLevel
  diet_flags: DietFlag[]
  supplement_b12: boolean | null
  nutrient_targets: NutrientTargets | null
  created_at: string
  updated_at: string
}

// ─────────────────────────────────────────────────────────────
// OnboardingInputs — collected during onboarding flow
// ─────────────────────────────────────────────────────────────
export type OnboardingInputs = {
  due_date: string            // ISO date string YYYY-MM-DD
  pre_pregnancy_weight_lb: number
  current_weight_lb: number
  height_in: number
  age: number
  activity_level: ActivityLevel
  diet_flags: DietFlag[]
  supplement_b12: boolean | null
}

// ─────────────────────────────────────────────────────────────
// Daily tap log row
// ─────────────────────────────────────────────────────────────
export type Tap = {
  id: string
  user_id: string
  log_date: string            // ISO date string YYYY-MM-DD
  food_id: string
  servings: number
  created_at: string
}

// ─────────────────────────────────────────────────────────────
// DailyTotals — accumulated nutrient amounts for the day
// ─────────────────────────────────────────────────────────────
export type DailyTotals = {
  [K in NutrientKey]: number
}
