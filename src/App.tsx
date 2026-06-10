import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AuthGate from './components/layout/AuthGate'

function DashboardPlaceholder() {
  return (
    <div className="min-h-dvh bg-sand flex flex-col">
      <div className="max-w-sm mx-auto w-full p-8">
        <p className="font-display text-[22px] text-ink mb-2">Dashboard</p>
        <p className="text-[14px] text-ink-3">Onboarding complete. Dashboard coming in Phase 4.</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthGate>
        <Routes>
          <Route path="/dashboard" element={<DashboardPlaceholder />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthGate>
    </BrowserRouter>
  )
}
