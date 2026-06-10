import { useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase/client'
import { getProfile } from '../../lib/supabase/queries'
import EmailStep from '../onboarding/EmailStep'
import OnboardingRouter from './OnboardingRouter'
import type { Profile } from '../../types'

type AuthGateProps = {
  children: ReactNode
}

type AuthState =
  | 'loading'
  | 'unauthenticated'
  | 'onboarding'
  | 'authenticated'

export default function AuthGate({ children }: AuthGateProps) {
  const [authState, setAuthState] = useState<AuthState>('loading')
  const [userId, setUserId] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  async function resolveState(session: Session | null) {
    if (!session) {
      setAuthState('unauthenticated')
      return
    }
    setUserId(session.user.id)
    setUserEmail(session.user.email ?? '')

    try {
      const profile: Profile | null = await getProfile(session.user.id)
      if (!profile || !profile.nutrient_targets) {
        setAuthState('onboarding')
      } else {
        setAuthState('authenticated')
      }
    } catch {
      // On fetch error, still try to show onboarding — safer than a blank screen
      setAuthState('onboarding')
    }
  }

  useEffect(() => {
    // Check existing session on mount
    supabase.auth.getSession().then(({ data }) => {
      void resolveState(data.session)
    })

    // Listen for session changes (login / logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: string, session: Session | null) => {
        void resolveState(session)
      },
    )

    return () => subscription.unsubscribe()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (authState === 'loading') {
    return (
      <div className="min-h-dvh bg-sand flex items-center justify-center">
        <div
          className="w-8 h-8 rounded-full border-2 border-coral border-t-transparent animate-spin"
          aria-label="Loading"
        />
      </div>
    )
  }

  if (authState === 'unauthenticated') {
    return (
      <div className="min-h-dvh bg-sand">
        <div className="max-w-sm mx-auto min-h-dvh flex flex-col">
          <EmailStep onAuthenticated={() => {
            // onAuthStateChange will fire and call resolveState — no manual state needed
          }} />
        </div>
      </div>
    )
  }

  if (authState === 'onboarding' && userId && userEmail) {
    return (
      <div className="min-h-dvh bg-sand">
        <OnboardingRouter
          userId={userId}
          email={userEmail}
          onComplete={() => setAuthState('authenticated')}
        />
      </div>
    )
  }

  return <>{children}</>
}
