import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AuthGate from './components/layout/AuthGate'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <BrowserRouter>
      <AuthGate>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthGate>
    </BrowserRouter>
  )
}
