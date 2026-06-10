import { useState } from 'react'
import { supabase } from '../../lib/supabase/client'

type EmailStepProps = {
  onAuthenticated: () => void
}

type Stage = 'email' | 'otp'

export default function EmailStep({ onAuthenticated }: EmailStepProps) {
  const [stage, setStage] = useState<Stage>(() => {
    // Restore OTP stage if user killed and reopened the app mid-flow
    return sessionStorage.getItem('birdie_otp_pending') === '1' ? 'otp' : 'email'
  })
  const [email, setEmail] = useState(
    () => sessionStorage.getItem('birdie_otp_email') ?? '',
  )
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [shakeOtp, setShakeOtp] = useState(false)

  async function sendOtp() {
    if (!email.trim()) return
    setLoading(true)
    setError(null)
    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { shouldCreateUser: true },
      })
      if (otpError) throw otpError
      sessionStorage.setItem('birdie_otp_pending', '1')
      sessionStorage.setItem('birdie_otp_email', email.trim())
      setStage('otp')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  async function verifyOtp() {
    if (otp.length !== 6) return
    setLoading(true)
    setError(null)
    try {
      const { error: verifyError } = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: otp,
        type: 'email',
      })
      if (verifyError) {
        setShakeOtp(true)
        setTimeout(() => setShakeOtp(false), 400)
        throw verifyError
      }
      sessionStorage.removeItem('birdie_otp_pending')
      sessionStorage.removeItem('birdie_otp_email')
      onAuthenticated()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'That code didn\'t match — try again.')
      setOtp('')
    } finally {
      setLoading(false)
    }
  }

  function handleOtpChange(val: string) {
    const digits = val.replace(/\D/g, '').slice(0, 6)
    setOtp(digits)
    if (digits.length === 6) {
      // Auto-submit when 6 digits entered
      setTimeout(() => verifyOtp(), 100)
    }
  }

  if (stage === 'otp') {
    return (
      <div className="flex flex-col h-full px-6 py-8">
        {/* Progress dots — step 1/6 */}
        <div className="flex gap-2 mb-10" role="progressbar" aria-valuenow={1} aria-valuemax={6} aria-label="Onboarding progress">
          <span className="w-2 h-2 rounded-full bg-coral" />
          <span className="w-2 h-2 rounded-full bg-ink-5" />
          <span className="w-2 h-2 rounded-full bg-ink-5" />
          <span className="w-2 h-2 rounded-full bg-ink-5" />
          <span className="w-2 h-2 rounded-full bg-ink-5" />
          <span className="w-2 h-2 rounded-full bg-ink-5" />
        </div>

        <h1 className="font-display text-[28px] text-ink mb-3">
          Check your email
        </h1>
        <p className="text-[13px] text-ink-3 mb-8">
          Sent to {email}
        </p>

        {/* OTP boxes */}
        <div className="flex justify-center mb-4">
          <label className="sr-only" htmlFor="otp-input">Enter 6-digit code</label>
          <input
            id="otp-input"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={otp}
            onChange={(e) => handleOtpChange(e.target.value)}
            maxLength={6}
            className={[
              'w-48 h-14 text-center text-2xl font-sans tracking-[0.5em] border-b-2 border-ink-5 bg-transparent outline-none',
              'focus:border-coral transition-colors',
              shakeOtp ? 'animate-[shake_0.2s_ease-in-out]' : '',
            ].join(' ')}
            aria-label="6-digit verification code"
            autoFocus
          />
        </div>

        {error && (
          <p className="text-[13px] text-coral text-center mb-4" role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setStage('email')
            setOtp('')
            setError(null)
          }}
          className="text-[13px] text-ink-3 text-center mb-8"
        >
          Didn&apos;t get it?{' '}
          <span className="text-coral underline">Resend code</span>
        </button>

        <div className="mt-auto">
          <button
            type="button"
            onClick={verifyOtp}
            disabled={otp.length !== 6 || loading}
            className="w-full h-14 rounded-pill bg-coral text-cream font-sans font-medium text-base disabled:opacity-50 transition-opacity"
          >
            {loading ? 'Verifying…' : 'Confirm →'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full px-6 py-8">
      {/* Progress dots — step 1/6 */}
      <div className="flex gap-2 mb-10" role="progressbar" aria-valuenow={1} aria-valuemax={6} aria-label="Onboarding progress">
        <span className="w-2 h-2 rounded-full bg-coral" />
        <span className="w-2 h-2 rounded-full bg-ink-5" />
        <span className="w-2 h-2 rounded-full bg-ink-5" />
        <span className="w-2 h-2 rounded-full bg-ink-5" />
        <span className="w-2 h-2 rounded-full bg-ink-5" />
        <span className="w-2 h-2 rounded-full bg-ink-5" />
      </div>

      <h1 className="font-display text-[28px] text-ink mb-3">
        What&apos;s your email?
      </h1>
      <p className="text-[15px] text-ink-2 mb-8">
        We&apos;ll send you a sign-in code — no password needed.
      </p>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && sendOtp()}
        placeholder="you@example.com"
        className="h-[60px] w-full px-4 rounded-xl bg-sand border border-ink-5 text-ink text-base outline-none focus:border-coral transition-colors mb-4"
        autoFocus
        autoComplete="email"
      />

      {error && (
        <p className="text-[13px] text-coral mb-4" role="alert">
          {error}
        </p>
      )}

      <div className="mt-auto">
        <button
          type="button"
          onClick={sendOtp}
          disabled={!email.trim() || loading}
          className="w-full h-14 rounded-pill bg-coral text-cream font-sans font-medium text-base disabled:opacity-50 transition-opacity"
        >
          {loading ? 'Sending…' : 'Send code →'}
        </button>
      </div>
    </div>
  )
}
