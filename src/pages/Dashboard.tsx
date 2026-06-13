import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase/client'
import { useProfile } from '../hooks/useProfile'
import { useTodayLog } from '../hooks/useTodayLog'
import { useDayBoundary } from '../hooks/useDayBoundary'
import { computeDailyTotals, computeRingFills } from '../lib/nutrition/credit'
import { parseDateLocal, pregnancyWeek } from '../lib/date/pregnancyWeek'
import { FOODS, FOOD_MAP } from '../data/foods'
import WeekHeader from '../components/dashboard/WeekHeader'
import NutrientRingGrid from '../components/dashboard/NutrientRingGrid'
import FoodStrip from '../components/dashboard/FoodStrip'
import B12Badge from '../components/dashboard/B12Badge'
import type { DietFlag } from '../types'

export default function Dashboard() {
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id ?? null)
    })
  }, [])

  const { profile, loading: profileLoading, error: profileError, reload } = useProfile()
  const { taps, addTap } = useTodayLog(userId)

  // Re-fetch profile and clear taps at local midnight
  const onNewDay = useCallback(() => { reload() }, [reload])
  useDayBoundary(onNewDay)

  // ── Loading ───────────────────────────────────────────────────────────────
  if (profileLoading) {
    return (
      <div className="min-h-dvh bg-sand flex items-center justify-center">
        <div
          className="w-8 h-8 rounded-full border-2 border-coral border-t-transparent animate-spin"
          aria-label="Loading dashboard"
        />
      </div>
    )
  }

  // ── Error ─────────────────────────────────────────────────────────────────
  if (profileError || !profile?.nutrient_targets) {
    return (
      <div className="min-h-dvh bg-sand flex flex-col items-center justify-center px-8 gap-4">
        <p className="font-display text-[22px] text-ink text-center">Something went wrong</p>
        <p className="text-[14px] text-ink-3 text-center">{profileError ?? 'Profile not found — please complete onboarding.'}</p>
        <button
          type="button"
          onClick={reload}
          className="h-14 px-8 rounded-pill bg-coral text-cream font-sans font-medium"
        >
          Retry
        </button>
      </div>
    )
  }

  // ── Compute ring state ────────────────────────────────────────────────────
  const targets = profile.nutrient_targets
  const totals  = computeDailyTotals(taps, FOOD_MAP)
  const fills   = computeRingFills(totals, targets)
  const week    = pregnancyWeek(parseDateLocal(profile.due_date))

  // ── Filter foods by user's diet flags ────────────────────────────────────
  const userFlags = new Set(profile.diet_flags as DietFlag[])
  const visibleFoods = FOODS.filter(food =>
    !(food.diet_excluded as DietFlag[]).some(flag => userFlags.has(flag)),
  )

  const tappedIds = new Set(taps.map(t => t.food_id))

  return (
    <div className="min-h-dvh bg-sand flex flex-col">
      <WeekHeader week={week} />

      <NutrientRingGrid
        fills={fills}
        targets={targets}
        week={week}
        hasTaps={taps.length > 0}
      />

      {userFlags.has('vegan') && (
        <B12Badge supplementB12={profile.supplement_b12} />
      )}

      <FoodStrip
        foods={visibleFoods}
        fills={fills}
        targets={targets}
        tappedIds={tappedIds}
        onTap={addTap}
      />
    </div>
  )
}
