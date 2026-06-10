import { useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase/client'
import EmailStep from '../onboarding/EmailStep'

type AuthGateProps = {
  children: ReactNode
}

type AuthState = 'loading' | 'unauthenticated' | 'authenticated'

export default function AuthGate({ children }: AuthGateProps) {
  const [state, setState] = useState<AuthState>('loading')

  useEffect(() => {
    // Check existing session on mount
    supabase.auth.getSession().then(({ data }) => {
      setState(data.session ? 'authenticated' : 'unauthenticated')
    })

    // Listen for session changes (login / logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: string, session: Session | null) => {
        setState(session ? 'authenticated' : 'unauthenticated')
      },
    )

    return () => subscription.unsubscribe()
  }, [])

  if (state === 'loading') {
    return (
      <div className="min-h-dvh bg-sand flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-coral border-t-transparent animate-spin" aria-label="Loading" />
      </div>
    )
  }

  if (state === 'unauthenticated') {
    return (
      <div className="min-h-dvh bg-sand">
        <div className="max-w-sm mx-auto min-h-dvh flex flex-col">
          <EmailStep onAuthenticated={() => setState('authenticated')} />
        </div>
      </div>
    )
  }

  return <>{children}</>
}
