#!/usr/bin/env node
/**
 * seed-foods.mjs — fetches USDA FDC Foundation Foods → writes src/data/foods.ts
 *
 * Usage:
 *   USDA_FDC_API_KEY=your_key node scripts/seed-foods.mjs
 *
 * Get a free API key at: https://fdc.nal.usda.gov/api-key-signup.html
 *
 * USDA FDC nutrient IDs used:
 *   folate:    435  (Total Folate)
 *   iron:      303
 *   iodine:    813
 *   choline:   1180
 *   calcium:   301
 *   vitamin_d: 328  (Vitamin D D2+D3 IU)
 *   dha:       621  (22:6 n-3, DHA)
 *   fiber:     291  (Fiber, total dietary)
 *   protein:   203
 *
 * Note: iodine (813) and DHA (621) are null on many Foundation Foods entries.
 * The script defaults these to 0 and logs a warning. Review after each run.
 */

import { writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT_PATH = join(__dirname, '../src/data/foods.ts')
const API_KEY = process.env.USDA_FDC_API_KEY

if (!API_KEY) {
  console.error('Error: USDA_FDC_API_KEY environment variable not set.')
  console.error('Usage: USDA_FDC_API_KEY=your_key node scripts/seed-foods.mjs')
  process.exit(1)
}

const NUTRIENT_IDS = {
  folate_mcg:    435,
  iron_mg:       303,
  iodine_mcg:    813,
  choline_mg:   1180,
  calcium_mg:    301,
  vitamin_d_iu:  328,
  dha_mg:        621,
  fiber_g:       291,
  protein_g:     203,
}

/**
 * Seed list — each entry maps a food to its FDC Foundation Food ID and serving size.
 * serving_g is the per-serving gram weight used to scale 100g nutrient amounts.
 * diet_excluded lists the diet flags that should hide this food from the strip.
 */
const SEED_LIST = [
  // ── Dark leafy greens ─────────────────────────────────────────────────────
  { fdcId: 168462, id: 'spinach_raw',       label: 'Spinach',          emoji: '🥬', serving_label: '1 cup raw (30g)',      serving_g: 30,  source: 'food', diet_excluded: [] },
  { fdcId: 323505, id: 'kale_raw',          label: 'Kale',             emoji: '🥬', serving_label: '1 cup raw (30g)',      serving_g: 30,  source: 'food', diet_excluded: [] },
  { fdcId: 170379, id: 'broccoli_raw',      label: 'Broccoli',         emoji: '🥦', serving_label: '1 cup florets (91g)', serving_g: 91,  source: 'food', diet_excluded: [] },
  { fdcId: 169230, id: 'bok_choy',          label: 'Bok choy',         emoji: '🥬', serving_label: '1 cup raw (70g)',      serving_g: 70,  source: 'food', diet_excluded: [] },
  { fdcId: 169242, id: 'collard_greens',    label: 'Collard greens',   emoji: '🥬', serving_label: '1 cup cooked (190g)', serving_g: 190, source: 'food', diet_excluded: [] },

  // ── Legumes ───────────────────────────────────────────────────────────────
  { fdcId: 172421, id: 'lentils_cooked',    label: 'Lentils',          emoji: '🫘', serving_label: '1 cup cooked (198g)', serving_g: 198, source: 'food', diet_excluded: [] },
  { fdcId: 173757, id: 'chickpeas_cooked',  label: 'Chickpeas',        emoji: '🫘', serving_label: '1 cup cooked (164g)', serving_g: 164, source: 'food', diet_excluded: [] },
  { fdcId: 173735, id: 'black_beans',       label: 'Black beans',      emoji: '🫘', serving_label: '1 cup cooked (172g)', serving_g: 172, source: 'food', diet_excluded: [] },
  { fdcId: 168411, id: 'edamame',           label: 'Edamame',          emoji: '🫛', serving_label: '1 cup shelled (155g)', serving_g: 155, source: 'food', diet_excluded: [] },
  { fdcId: 173745, id: 'kidney_beans',      label: 'Kidney beans',     emoji: '🫘', serving_label: '1 cup cooked (177g)', serving_g: 177, source: 'food', diet_excluded: [] },
  { fdcId: 175199, id: 'pinto_beans',       label: 'Pinto beans',      emoji: '🫘', serving_label: '1 cup cooked (171g)', serving_g: 171, source: 'food', diet_excluded: [] },

  // ── Dairy ─────────────────────────────────────────────────────────────────
  { fdcId: 171265, id: 'whole_milk',        label: 'Whole milk',       emoji: '🥛', serving_label: '1 cup (244ml)',        serving_g: 244, source: 'food', diet_excluded: ['vegan', 'dairy_free'] },
  { fdcId: 171304, id: 'greek_yogurt',      label: 'Greek yogurt',     emoji: '🥣', serving_label: '1 cup (245g)',         serving_g: 245, source: 'food', diet_excluded: ['vegan', 'dairy_free'] },
  { fdcId: 171256, id: 'plain_yogurt',      label: 'Yogurt',           emoji: '🥣', serving_label: '1 cup (245g)',         serving_g: 245, source: 'food', diet_excluded: ['vegan', 'dairy_free'] },
  { fdcId: 173414, id: 'cheddar_cheese',    label: 'Cheddar',          emoji: '🧀', serving_label: '1 oz (28g)',           serving_g: 28,  source: 'food', diet_excluded: ['vegan', 'dairy_free'] },
  { fdcId: 173418, id: 'cottage_cheese',    label: 'Cottage cheese',   emoji: '🥣', serving_label: '½ cup (113g)',         serving_g: 113, source: 'food', diet_excluded: ['vegan', 'dairy_free'] },

  // ── Eggs ──────────────────────────────────────────────────────────────────
  { fdcId: 173424, id: 'egg_hardboiled',    label: 'Egg',              emoji: '🥚', serving_label: '1 large hard-boiled (50g)', serving_g: 50, source: 'food', diet_excluded: ['vegan'] },

  // ── Seafood ───────────────────────────────────────────────────────────────
  { fdcId: 175167, id: 'salmon_wild',       label: 'Salmon',           emoji: '🐟', serving_label: '3 oz cooked (85g)',    serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },
  { fdcId: 175139, id: 'sardines_canned',   label: 'Sardines',         emoji: '🐟', serving_label: '2 sardines (48g)',     serving_g: 48,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },
  { fdcId: 172006, id: 'tuna_canned',       label: 'Canned tuna',      emoji: '🐟', serving_label: '3 oz (85g)',           serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },
  { fdcId: 175180, id: 'shrimp_cooked',     label: 'Shrimp',           emoji: '🍤', serving_label: '3 oz cooked (85g)',    serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },
  { fdcId: 175159, id: 'cod_baked',         label: 'Cod',              emoji: '🐟', serving_label: '3 oz cooked (85g)',    serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },
  { fdcId: 175131, id: 'mackerel_canned',   label: 'Mackerel',         emoji: '🐟', serving_label: '3 oz canned (85g)',    serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },

  // ── Enriched grains ───────────────────────────────────────────────────────
  { fdcId: 173904, id: 'oatmeal_cooked',    label: 'Oatmeal',          emoji: '🫙', serving_label: '1 cup cooked (234g)', serving_g: 234, source: 'food', diet_excluded: [] },
  { fdcId: 172687, id: 'whole_wheat_bread', label: 'Whole wheat bread', emoji: '🍞', serving_label: '1 slice (28g)',       serving_g: 28,  source: 'food', diet_excluded: [] },
  { fdcId: 169704, id: 'brown_rice',        label: 'Brown rice',       emoji: '🍚', serving_label: '1 cup cooked (195g)', serving_g: 195, source: 'food', diet_excluded: [] },
  { fdcId: 168917, id: 'quinoa_cooked',     label: 'Quinoa',           emoji: '🌾', serving_label: '1 cup cooked (185g)', serving_g: 185, source: 'food', diet_excluded: [] },
  { fdcId: 172028, id: 'pasta_enriched',    label: 'Pasta',            emoji: '🍝', serving_label: '1 cup cooked (140g)', serving_g: 140, source: 'food', diet_excluded: [] },

  // ── Nuts & seeds ─────────────────────────────────────────────────────────
  { fdcId: 170567, id: 'almonds',           label: 'Almonds',          emoji: '🥜', serving_label: '1 oz (28g)',           serving_g: 28,  source: 'food', diet_excluded: ['nut_allergy'] },
  { fdcId: 170562, id: 'sunflower_seeds',   label: 'Sunflower seeds',  emoji: '🌻', serving_label: '1 oz (28g)',           serving_g: 28,  source: 'food', diet_excluded: [] },
  { fdcId: 170188, id: 'pumpkin_seeds',     label: 'Pumpkin seeds',    emoji: '🎃', serving_label: '1 oz (28g)',           serving_g: 28,  source: 'food', diet_excluded: [] },
  { fdcId: 170187, id: 'walnuts',           label: 'Walnuts',          emoji: '🥜', serving_label: '1 oz (28g)',           serving_g: 28,  source: 'food', diet_excluded: ['nut_allergy'] },
  { fdcId: 170554, id: 'chia_seeds',        label: 'Chia seeds',       emoji: '🌱', serving_label: '2 tbsp (20g)',         serving_g: 20,  source: 'food', diet_excluded: [] },
  { fdcId: 169414, id: 'flaxseeds',         label: 'Flaxseeds',        emoji: '🌱', serving_label: '2 tbsp (14g)',         serving_g: 14,  source: 'food', diet_excluded: [] },

  // ── Soy protein ───────────────────────────────────────────────────────────
  { fdcId: 174270, id: 'tofu_firm',         label: 'Tofu',             emoji: '🫙', serving_label: '3 oz firm (85g)',      serving_g: 85,  source: 'food', diet_excluded: [] },
  { fdcId: 174272, id: 'tempeh',            label: 'Tempeh',           emoji: '🫙', serving_label: '3 oz (85g)',           serving_g: 85,  source: 'food', diet_excluded: [] },

  // ── Meat & poultry ────────────────────────────────────────────────────────
  { fdcId: 171477, id: 'chicken_breast',    label: 'Chicken breast',   emoji: '🍗', serving_label: '3 oz cooked (85g)',    serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },
  { fdcId: 174032, id: 'beef_lean',         label: 'Beef',             emoji: '🥩', serving_label: '3 oz cooked (85g)',    serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },
  { fdcId: 168626, id: 'beef_liver',        label: 'Beef liver',       emoji: '🥩', serving_label: '3 oz cooked (85g)',    serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },
  { fdcId: 171495, id: 'turkey_breast',     label: 'Turkey',           emoji: '🦃', serving_label: '3 oz cooked (85g)',    serving_g: 85,  source: 'food', diet_excluded: ['vegan', 'vegetarian'] },

  // ── Fruits & vegetables ───────────────────────────────────────────────────
  { fdcId: 168482, id: 'sweet_potato',      label: 'Sweet potato',     emoji: '🍠', serving_label: '1 medium baked (128g)', serving_g: 128, source: 'food', diet_excluded: [] },
  { fdcId: 171705, id: 'avocado',           label: 'Avocado',          emoji: '🥑', serving_label: '½ medium (75g)',       serving_g: 75,  source: 'food', diet_excluded: [] },
  { fdcId: 169097, id: 'orange',            label: 'Orange',           emoji: '🍊', serving_label: '1 medium (131g)',      serving_g: 131, source: 'food', diet_excluded: [] },
  { fdcId: 173944, id: 'banana',            label: 'Banana',           emoji: '🍌', serving_label: '1 medium (118g)',      serving_g: 118, source: 'food', diet_excluded: [] },
  { fdcId: 167762, id: 'strawberries',      label: 'Strawberries',     emoji: '🍓', serving_label: '1 cup (152g)',         serving_g: 152, source: 'food', diet_excluded: [] },
  { fdcId: 168151, id: 'dried_apricots',    label: 'Dried apricots',   emoji: '🍑', serving_label: '¼ cup (33g)',          serving_g: 33,  source: 'food', diet_excluded: [] },

  // ── Other ─────────────────────────────────────────────────────────────────
  { fdcId: 172470, id: 'peanut_butter',     label: 'Peanut butter',    emoji: '🥜', serving_label: '2 tbsp (32g)',         serving_g: 32,  source: 'food', diet_excluded: ['vegan', 'nut_allergy'] },
  { fdcId: 174287, id: 'hummus',            label: 'Hummus',           emoji: '🫙', serving_label: '¼ cup (62g)',          serving_g: 62,  source: 'food', diet_excluded: [] },
]

async function fetchFood(fdcId) {
  const url = `https://api.nal.usda.gov/fdc/v1/food/${fdcId}?api_key=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`FDC ${fdcId}: HTTP ${res.status}`)
  return res.json()
}

function extractNutrient(fdcFood, nutrientId) {
  const item = fdcFood.foodNutrients?.find(n =>
    (n.nutrient?.id ?? n.nutrientId) === nutrientId
  )
  return item?.amount ?? item?.value ?? null
}

async function seedFood(entry) {
  const data = await fetchFood(entry.fdcId)
  const per100 = {}
  const nullWarnings = []

  for (const [key, id] of Object.entries(NUTRIENT_IDS)) {
    const raw = extractNutrient(data, id)
    if (raw === null) {
      nullWarnings.push(key)
      per100[key] = 0
    } else {
      per100[key] = raw
    }
  }

  if (nullWarnings.length > 0) {
    console.warn(`  ⚠️  ${entry.id} (FDC ${entry.fdcId}): null for ${nullWarnings.join(', ')} → defaulted to 0`)
  }

  const scale = entry.serving_g / 100
  const nutrients = {}
  for (const key of Object.keys(NUTRIENT_IDS)) {
    nutrients[key] = Math.round(per100[key] * scale * 100) / 100
  }

  return { ...entry, fdcId: undefined, nutrients }
}

console.log(`Seeding ${SEED_LIST.length} foods from USDA FDC…\n`)

const foods = []
for (const entry of SEED_LIST) {
  process.stdout.write(`  ${entry.id} (FDC ${entry.fdcId})… `)
  try {
    const food = await seedFood(entry)
    foods.push(food)
    console.log('✓')
  } catch (err) {
    console.error(`\n  ❌ Failed: ${err.message}`)
    process.exit(1)
  }
}

// Append the 4 supplement entries (not from USDA — manually authored)
const SUPPLEMENTS = [
  {
    id: 'prenatal_vitamin',
    label: 'Prenatal vitamin',
    emoji: '💊',
    serving_label: '1 tablet',
    source: 'supplement',
    diet_excluded: [],
    nutrients: {
      folate_mcg: 800, iron_mg: 27, iodine_mcg: 150, choline_mg: 0,
      calcium_mg: 200, vitamin_d_iu: 400, dha_mg: 0, fiber_g: 0, protein_g: 0,
    },
  },
  {
    id: 'iron_supplement_27',
    label: 'Iron supplement (27 mg)',
    emoji: '💊',
    serving_label: '27 mg tablet',
    source: 'supplement',
    diet_excluded: [],
    nutrients: {
      folate_mcg: 0, iron_mg: 27, iodine_mcg: 0, choline_mg: 0,
      calcium_mg: 0, vitamin_d_iu: 0, dha_mg: 0, fiber_g: 0, protein_g: 0,
    },
  },
  {
    id: 'iron_supplement_65',
    label: 'Iron supplement (65 mg)',
    emoji: '💊',
    serving_label: '65 mg tablet',
    source: 'supplement',
    diet_excluded: [],
    nutrients: {
      folate_mcg: 0, iron_mg: 65, iodine_mcg: 0, choline_mg: 0,
      calcium_mg: 0, vitamin_d_iu: 0, dha_mg: 0, fiber_g: 0, protein_g: 0,
    },
  },
  {
    id: 'dha_supplement',
    label: 'DHA supplement',
    emoji: '💊',
    serving_label: '200 mg softgel',
    source: 'supplement',
    diet_excluded: [],
    nutrients: {
      folate_mcg: 0, iron_mg: 0, iodine_mcg: 0, choline_mg: 0,
      calcium_mg: 0, vitamin_d_iu: 0, dha_mg: 200, fiber_g: 0, protein_g: 0,
    },
  },
]

const allFoods = [...foods, ...SUPPLEMENTS]

// Generate TypeScript file
const lines = [
  '// AUTO-GENERATED by scripts/seed-foods.mjs — do not hand-edit.',
  `// Generated: ${new Date().toISOString()}`,
  `// Source: USDA FDC Foundation Foods + manually authored supplements`,
  `// Re-run: USDA_FDC_API_KEY=your_key node scripts/seed-foods.mjs`,
  '',
  "import type { Food } from '../types'",
  '',
  'export const FOODS: Food[] = ' + JSON.stringify(allFoods, null, 2),
  '',
  '// Quick lookup by id',
  'export const FOOD_MAP: Record<string, Food> = Object.fromEntries(FOODS.map(f => [f.id, f]))',
]

writeFileSync(OUT_PATH, lines.join('\n'), 'utf8')
console.log(`\n✅ Wrote ${allFoods.length} foods (${foods.length} from USDA + ${SUPPLEMENTS.length} supplements) to src/data/foods.ts`)
console.log('\nNext: review iodine/DHA warnings above, spot-check 3–4 values at fdc.nal.usda.gov, then commit.')
