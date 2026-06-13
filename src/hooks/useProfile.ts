import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase/client'
import { getProfile } from '../lib/supabase/queries'
import type { Profile } from '../types'

type UseProfileResult = {
  profile: Profile | null
  loading: boolean
  error: string | null
  reload: () => void
}

export function useProfile(): UseProfileResult {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    supabase.auth.getUser().then(({ data }) => {
      if (cancelled) return
      if (!data.user) { setLoading(false); return }
      return getProfile(data.user.id)
    }).then(p => {
      if (cancelled) return
      setProfile(p ?? null)
    }).catch(err => {
      if (cancelled) return
      setError(err instanceof Error ? err.message : 'Failed to load profile')
    }).finally(() => {
      if (!cancelled) setLoading(false)
    })

    return () => { cancelled = true }
  }, [tick])

  return { profile, loading, error, reload: () => setTick(t => t + 1) }
}
