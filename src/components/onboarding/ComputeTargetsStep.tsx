import { useEffect, useState } from 'react'
import { computeTargets } from '../../lib/nutrition/targets'
import { upsertProfile } from '../../lib/supabase/queries'
import type { OnboardingInputs } from '../../types'

type ComputeTargetsStepProps = {
  userId: string
  email: string
  inputs: OnboardingInputs
  onComplete: () => void
}

type Status = 'computing' | 'error'

export default function ComputeTargetsStep({
  userId,
  email,
  inputs,
  onComplete,
}: ComputeTargetsStepProps) {
  const [status, setStatus] = useState<Status>('computing')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function run() {
      try {
        // TODO(Phase 3a): computeTargets stub — returns hardcoded NIH ODS base values.
        // Replace with real personalized formula in Phase 3a.
        const targets = computeTargets(inputs)
        await upsertProfile(userId, email, inputs, targets)
        if (!cancelled) onComplete()
      } catch (err: unknown) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
          setStatus('error')
        }
      }
    }

    void run()
    return () => { cancelled = true }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (status === 'error') {
    return (
      <div className="flex flex-col flex-1 items-center justify-center px-6 py-8 gap-6">
        <p className="font-display text-[22px] text-ink text-center">
          Something went wrong
        </p>
        <p className="text-[14px] text-ink-3 text-center">{errorMsg}</p>
        <button
          type="button"
          onClick={() => {
            setStatus('computing')
            setErrorMsg(null)
            // Re-trigger effect by forcing remount — or just reload
            window.location.reload()
          }}
          className="h-14 px-8 rounded-pill bg-coral text-cream font-sans font-medium"
        >
          Try again
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center px-6 py-8 gap-6">
      <div
        className="w-12 h-12 rounded-full border-2 border-coral border-t-transparent animate-spin"
        aria-label="Setting up your plan"
      />
      <p className="font-display text-[22px] text-ink text-center">
        Setting up your plan…
      </p>
      <p className="text-[14px] text-ink-3 text-center">
        This only takes a moment.
      </p>
    </div>
  )
}
