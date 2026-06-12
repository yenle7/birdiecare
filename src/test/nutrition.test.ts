import { describe, it, expect } from 'vitest'
import { computeTargets } from '../lib/nutrition/targets'
import type { OnboardingInputs } from '../types'

/**
 * Fixed reference date: 2026-01-01 (local midnight).
 * All due dates are computed as: new Date(2026, 0, 1) + (40 - week) * 7 days
 * so that pregnancyWeek(dueDate, TODAY) == the intended week.
 *
 * Derived due dates (verified):
 *   Week  8 → 2026-08-13
 *   Week 10 → 2026-07-30
 *   Week 20 → 2026-05-21
 *   Week 22 → 2026-05-07
 *   Week 30 → 2026-03-12
 *   Week 32 → 2026-02-26
 *   Week 34 → 2026-02-12
 */
const TODAY = new Date(2026, 0, 1)

/** Add days to a Date and return an ISO YYYY-MM-DD string. */
function dueDate(weeksAhead: number): string {
  const ms = TODAY.getTime() + weeksAhead * 7 * 24 * 60 * 60 * 1000
  const d = new Date(ms)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

// ─── Shared base profile (Maya-ish) ──────────────────────────────────────────
// 31 yo, 5'5" (65 in), 130 lb pre / varies current, sedentary, no diet flags
const BASE: Omit<OnboardingInputs, 'due_date' | 'current_weight_lb'> = {
  pre_pregnancy_weight_lb: 130,
  height_in: 65,
  age: 31,
  activity_level: 'sedentary',
  diet_flags: [],
  supplement_b12: null,
}

function inputs(overrides: Partial<OnboardingInputs> & { weeks_to_due: number; current_weight_lb: number }): OnboardingInputs {
  const { weeks_to_due, ...rest } = overrides
  return { ...BASE, ...rest, due_date: dueDate(weeks_to_due) }
}

// ─── Base nutrient assertions ─────────────────────────────────────────────────
function expectBaseNutrients(t: ReturnType<typeof computeTargets>) {
  expect(t.folate_mcg).toBe(600)
  expect(t.iodine_mcg).toBe(220)
  expect(t.choline_mg).toBe(450)
  expect(t.vitamin_d_iu).toBe(600)
  expect(t.dha_mg).toBe(200)
  expect(t.fiber_g).toBe(28)
}

// ─────────────────────────────────────────────────────────────────────────────
// Trimester 1 cases
// ─────────────────────────────────────────────────────────────────────────────
describe('T1 — no diet flags', () => {
  it('case 1: normal profile — protein floor at pre-kg × 0.8, correct EER', () => {
    // pre_kg = 130/2.205 = 58.957; round(58.957 × 0.8) = round(47.166) = 47 > 46 (floor)
    const t = computeTargets(inputs({ weeks_to_due: 30, current_weight_lb: 130 }), TODAY)
    expect(t.protein_g).toBe(47)
    expect(t.iron_mg).toBe(27)
    expect(t.calcium_mg).toBe(1000)
    expect(t.eer_kcal).toBe(1890)  // 354 − 214.21 + (551.83 + 1198.63) + 0
    expectBaseNutrients(t)
  })

  it('case 2: teen (17 yo) — calcium 1300, protein hits floor 46', () => {
    // pre_kg = 120/2.205 = 54.422; round(54.422 × 0.8) = round(43.537) = 44 → max(46, 44) = 46
    const t = computeTargets(
      inputs({ weeks_to_due: 32, current_weight_lb: 120, pre_pregnancy_weight_lb: 120, age: 17, height_in: 64 }),
      TODAY,
    )
    expect(t.protein_g).toBe(46)
    expect(t.calcium_mg).toBe(1300)
    expect(t.iron_mg).toBe(27)
  })

  it('case 3: low pre-pregnancy BMI (<18.5) — calcium 1300, protein hits floor 46', () => {
    // pre_kg = 100/2.205 = 45.351; height_m = 66*0.0254 = 1.6764
    // BMI = 45.351 / (1.6764²) = 45.351 / 2.8103 = 16.14 < 18.5
    // round(45.351 × 0.8) = round(36.281) = 36 → max(46, 36) = 46
    const t = computeTargets(
      inputs({ weeks_to_due: 30, pre_pregnancy_weight_lb: 100, current_weight_lb: 100, height_in: 66, age: 25 }),
      TODAY,
    )
    expect(t.protein_g).toBe(46)
    expect(t.calcium_mg).toBe(1300)
  })
})

describe('T1 — diet flags', () => {
  it('case 4: vegan — iron × 1.8, calcium 1200, protein normal', () => {
    // pre_kg = 140/2.205 = 63.492; round(63.492 × 0.8) = round(50.793) = 51
    const t = computeTargets(
      inputs({ weeks_to_due: 30, pre_pregnancy_weight_lb: 140, current_weight_lb: 140, age: 28, diet_flags: ['vegan'] }),
      TODAY,
    )
    expect(t.protein_g).toBe(51)
    expect(t.iron_mg).toBe(49)       // round(27 × 1.8) = round(48.6) = 49
    expect(t.calcium_mg).toBe(1200)  // max(1000, 1200)
  })

  it('case 5: vegetarian — iron × 1.8 only; calcium unchanged', () => {
    const t = computeTargets(
      inputs({ weeks_to_due: 30, current_weight_lb: 130, diet_flags: ['vegetarian'] }),
      TODAY,
    )
    expect(t.iron_mg).toBe(49)
    expect(t.calcium_mg).toBe(1000)
    expect(t.protein_g).toBe(47)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// Trimester 2 cases
// ─────────────────────────────────────────────────────────────────────────────
describe('T2 — no diet flags', () => {
  it('case 6: normal profile — protein 72, EER +340 vs T1', () => {
    // curr_kg = 145/2.205 = 65.760; round(65.760 × 1.1) = round(72.336) = 72 > 71 (floor)
    const t = computeTargets(inputs({ weeks_to_due: 20, current_weight_lb: 145 }), TODAY)
    expect(t.protein_g).toBe(72)
    expect(t.eer_kcal).toBe(2294)  // 1953.93 + 340
    expect(t.iron_mg).toBe(27)
    expect(t.calcium_mg).toBe(1000)
    expectBaseNutrients(t)
  })

  it('case 7: T2 EER is 340 kcal higher than same-profile T1 EER', () => {
    const t1 = computeTargets(inputs({ weeks_to_due: 30, current_weight_lb: 145 }), TODAY)
    const t2 = computeTargets(inputs({ weeks_to_due: 20, current_weight_lb: 145 }), TODAY)
    expect(t2.eer_kcal - t1.eer_kcal).toBe(340)
  })

  it('case 8: active PA raises EER significantly vs sedentary', () => {
    const sedentary = computeTargets(inputs({ weeks_to_due: 20, current_weight_lb: 145, activity_level: 'sedentary' }), TODAY)
    const active    = computeTargets(inputs({ weeks_to_due: 20, current_weight_lb: 145, activity_level: 'active' }), TODAY)
    expect(active.eer_kcal).toBe(2784)   // 2443.74 + 340
    expect(active.eer_kcal).toBeGreaterThan(sedentary.eer_kcal + 400)
  })

  it('case 9: low_active PA is between sedentary and active', () => {
    const sedentary  = computeTargets(inputs({ weeks_to_due: 20, current_weight_lb: 145, activity_level: 'sedentary' }), TODAY)
    const low_active = computeTargets(inputs({ weeks_to_due: 20, current_weight_lb: 145, activity_level: 'low_active' }), TODAY)
    const active     = computeTargets(inputs({ weeks_to_due: 20, current_weight_lb: 145, activity_level: 'active' }), TODAY)
    expect(low_active.eer_kcal).toBeGreaterThan(sedentary.eer_kcal)
    expect(low_active.eer_kcal).toBeLessThan(active.eer_kcal)
    expect(low_active.eer_kcal).toBe(2512) // 2171.62 + 340
  })
})

describe('T2 — diet flags', () => {
  it('case 10: vegan — iron 49, calcium 1200, protein elevated by higher current weight', () => {
    // curr_kg = 148/2.205 = 67.120; round(67.120 × 1.1) = round(73.832) = 74
    const t = computeTargets(
      inputs({ weeks_to_due: 18, pre_pregnancy_weight_lb: 135, current_weight_lb: 148, age: 29, diet_flags: ['vegan'] }),
      TODAY,
    )
    expect(t.iron_mg).toBe(49)
    expect(t.calcium_mg).toBe(1200)
    expect(t.protein_g).toBe(74)
  })

  it('case 11: dairy_free — calcium 1200, iron unchanged', () => {
    const t = computeTargets(inputs({ weeks_to_due: 20, current_weight_lb: 145, diet_flags: ['dairy_free'] }), TODAY)
    expect(t.calcium_mg).toBe(1200)
    expect(t.iron_mg).toBe(27)
    expect(t.protein_g).toBe(72)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// Trimester 3 cases
// ─────────────────────────────────────────────────────────────────────────────
describe('T3 — no diet flags', () => {
  it('case 12: normal profile — protein above T2, EER +452 vs T1', () => {
    // curr_kg = 155/2.205 = 70.295; round(70.295 × 1.1) = round(77.324) = 77
    const t = computeTargets(inputs({ weeks_to_due: 8, current_weight_lb: 155 }), TODAY)
    expect(t.protein_g).toBe(77)
    expect(t.eer_kcal).toBe(2448)  // 1996.38 + 452
    expect(t.iron_mg).toBe(27)
    expect(t.calcium_mg).toBe(1000)
    expectBaseNutrients(t)
  })

  it('case 13: T3 EER is 452 kcal higher than same-profile T1 EER', () => {
    const t1 = computeTargets(inputs({ weeks_to_due: 30, current_weight_lb: 155 }), TODAY)
    const t3 = computeTargets(inputs({ weeks_to_due: 8, current_weight_lb: 155 }), TODAY)
    expect(t3.eer_kcal - t1.eer_kcal).toBe(452)
  })
})

describe('T3 — diet flags', () => {
  it('case 14: vegan — iron 49, calcium 1200', () => {
    const t = computeTargets(
      inputs({ weeks_to_due: 6, current_weight_lb: 155, diet_flags: ['vegan'] }),
      TODAY,
    )
    expect(t.iron_mg).toBe(49)
    expect(t.calcium_mg).toBe(1200)
    expect(t.protein_g).toBe(77)
  })

  it('case 15: teen vegan — calcium 1300 (teen overrides 1200 vegan floor); protein hits floor 71', () => {
    // curr_kg = 130/2.205 = 58.957; round(58.957 × 1.1) = round(64.852) = 65 → max(71, 65) = 71
    // age 17 → calcium base = 1300; vegan → max(1300, 1200) = 1300 (teen wins)
    const t = computeTargets(
      inputs({
        weeks_to_due: 10,
        pre_pregnancy_weight_lb: 115,
        current_weight_lb: 130,
        height_in: 63,
        age: 17,
        diet_flags: ['vegan'],
      }),
      TODAY,
    )
    expect(t.protein_g).toBe(71)
    expect(t.iron_mg).toBe(49)
    expect(t.calcium_mg).toBe(1300)
  })
})
