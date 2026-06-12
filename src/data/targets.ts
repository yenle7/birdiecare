import type { ActivityLevel } from '../types'

// NIH ODS DRI tables, pregnancy 19–50 yr
// https://ods.od.nih.gov/HealthInformation/nutrientrecommendations.aspx
// DGA 2020–2025 for DHA (p.116) and fiber (p.114)
// Vitamin D: NIH ODS 2011 update (600 IU RDA); older IOM/PMC value of 200 IU is superseded
export const BASE_TARGETS = {
  folate_mcg:    600,  // RDA — NTD prevention
  iron_mg:        27,  // RDA — leading nutrient gap in pregnancy
  iodine_mcg:   220,  // RDA — many prenatals omit entirely
  choline_mg:   450,  // AI  — most prenatals significantly under-dose
  calcium_mg:  1000,  // RDA — 1300 for age < 19 or pre-pregnancy BMI < 18.5
  vitamin_d_iu: 600,  // RDA — 2011 NIH ODS update
  dha_mg:       200,  // AI  — DGA p.116; PMC6413112 notes uncertain evidence, DGA retained
  fiber_g:       28,  // AI  — DGA p.114
} as const

// IOM 2002 physical-activity coefficients; source: PMC6413112
export const PA_COEFFICIENTS: Record<ActivityLevel, number> = {
  sedentary:  1.00,
  low_active: 1.12,
  active:     1.27,
}

// EER trimester energy additions — DGA 2020–2025 Table 5-2 p.111
export const EER_TRIMESTER_DELTA: Record<1 | 2 | 3, number> = {
  1:   0,
  2: 340,
  3: 452,
}
