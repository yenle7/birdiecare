import { BrowserRouter } from 'react-router-dom'
import AuthGate from './components/layout/AuthGate'

export default function App() {
  return (
    <BrowserRouter>
      <AuthGate>
        <p className="p-8 text-ink font-display text-2xl">Authenticated</p>
      </AuthGate>
    </BrowserRouter>
  )
}
