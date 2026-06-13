import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase/client'
import { getTodayLog, insertTap } from '../lib/supabase/queries'
import { todayISO } from '../lib/date/pregnancyWeek'
import type { Tap } from '../types'

type UseTodayLogResult = {
  taps: Tap[]
  logDate: string
  loading: boolean
  addTap: (foodId: string) => void
}

export function useTodayLog(userId: string | null): UseTodayLogResult {
  const logDate = todayISO()
  const [taps, setTaps] = useState<Tap[]>([])
  const [loading, setLoading] = useState(true)
  // Track last tap time per food_id to enforce 300ms debounce
  const lastTapAt = useRef<Record<string, number>>({})

  useEffect(() => {
    if (!userId) { setLoading(false); return }
    let cancelled = false

    getTodayLog(userId, logDate).then(rows => {
      if (!cancelled) { setTaps(rows); setLoading(false) }
    }).catch(() => {
      if (!cancelled) setLoading(false)
    })

    return () => { cancelled = true }
  }, [userId, logDate])

  const addTap = useCallback((foodId: string) => {
    if (!userId) return

    // 300 ms debounce — prevents accidental double-taps
    const now = Date.now()
    if (now - (lastTapAt.current[foodId] ?? 0) < 300) return
    lastTapAt.current[foodId] = now

    const optimisticId = `opt-${now}-${foodId}`
    const optimistic: Tap = {
      id: optimisticId,
      user_id: userId,
      log_date: logDate,
      food_id: foodId,
      servings: 1,
      created_at: new Date().toISOString(),
    }

    setTaps(prev => [...prev, optimistic])

    insertTap(userId, foodId, logDate).then(real => {
      setTaps(prev => prev.map(t => t.id === optimisticId ? real : t))
    }).catch(() => {
      // Roll back the optimistic tap on failure
      setTaps(prev => prev.filter(t => t.id !== optimisticId))
    })
  }, [userId, logDate])

  return { taps, logDate, loading, addTap }
}
