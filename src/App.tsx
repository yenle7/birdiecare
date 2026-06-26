import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AuthGate from './components/layout/AuthGate'
import Dashboard from './pages/Dashboard'
import LandingPage from './pages/LandingPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page — no auth required */}
        <Route path="/" element={<LandingPage />} />

        {/* App — AuthGate handles email step, onboarding, and dashboard */}
        <Route path="/*" element={
          <AuthGate>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AuthGate>
        } />
      </Routes>
    </BrowserRouter>
  )
}
