import { supabase } from './client'
import type { OnboardingInputs, NutrientTargets, Profile, Tap } from '../../types'

// ─────────────────────────────────────────────────────────────
// upsertProfile
// Writes (or updates) the profiles row after onboarding completes.
// ─────────────────────────────────────────────────────────────
export async function upsertProfile(
  userId: string,
  email: string,
  inputs: OnboardingInputs,
  targets: NutrientTargets,
): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .upsert(
      {
        id: userId,
        email,
        due_date: inputs.due_date,
        pre_pregnancy_weight_lb: inputs.pre_pregnancy_weight_lb,
        current_weight_lb: inputs.current_weight_lb,
        height_in: inputs.height_in,
        age: inputs.age,
        activity_level: inputs.activity_level,
        diet_flags: inputs.diet_flags,
        supplement_b12: inputs.supplement_b12,
        nutrient_targets: targets,
      },
      { onConflict: 'id' },
    )
    .select()
    .single()

  if (error) throw error
  return data as Profile
}

// ─────────────────────────────────────────────────────────────
// getProfile
// Fetches the current user's profile row.
// ─────────────────────────────────────────────────────────────
export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle()

  if (error) throw error
  return data as Profile | null
}

// ─────────────────────────────────────────────────────────────
// insertTap
// Records a food tap (one serving) in daily_logs.
// log_date is captured at tap-time to avoid midnight boundary issues.
// ─────────────────────────────────────────────────────────────
export async function insertTap(
  userId: string,
  foodId: string,
  logDate: string, // ISO date string — captured at tap-time
  servings = 1,
): Promise<Tap> {
  const { data, error } = await supabase
    .from('daily_logs')
    .insert({
      user_id: userId,
      food_id: foodId,
      log_date: logDate,
      servings,
    })
    .select()
    .single()

  if (error) throw error
  return data as Tap
}

// ─────────────────────────────────────────────────────────────
// getTodayLog
// Returns all tap rows for the current user on the given date.
// ─────────────────────────────────────────────────────────────
export async function getTodayLog(
  userId: string,
  logDate: string, // ISO date string
): Promise<Tap[]> {
  const { data, error } = await supabase
    .from('daily_logs')
    .select('*')
    .eq('user_id', userId)
    .eq('log_date', logDate)
    .order('created_at', { ascending: true })

  if (error) throw error
  return (data ?? []) as Tap[]
}
