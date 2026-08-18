import { useEffect, useState, type ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { NewAnalysis, Questions, Documents, Processing, Result } from './pages/Analysis'
import { NotFound } from './pages/NotFound'
import { supabase } from './lib/supabase'

function RequireAuth({ children }: { children: ReactNode }) {
  const isDemo = localStorage.getItem('indef_demo_session') === 'true'
  const [state, setState] = useState<'loading' | 'authenticated' | 'anonymous'>(
    isDemo ? 'authenticated' : 'loading',
  )

  useEffect(() => {
    if (isDemo) return
    if (!supabase) {
      setState('anonymous')
      return
    }

    void supabase.auth.getSession().then(({ data }) => {
      setState(data.session ? 'authenticated' : 'anonymous')
    })
  }, [isDemo])

  if (state === 'loading') {
    return <main className="route-loading" aria-live="polite"><span className="spinner" />Carregando sua área…</main>
  }
  return state === 'authenticated' ? children : <Navigate to="/entrar" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/entrar" element={<Login />} />
      <Route path="/app" element={<RequireAuth><Dashboard /></RequireAuth>} />
      <Route path="/analise/nova" element={<RequireAuth><NewAnalysis /></RequireAuth>} />
      <Route path="/analise/perguntas" element={<RequireAuth><Questions /></RequireAuth>} />
      <Route path="/analise/documentos" element={<RequireAuth><Documents /></RequireAuth>} />
      <Route path="/analise/processando" element={<RequireAuth><Processing /></RequireAuth>} />
      <Route path="/analise/resultado/demo" element={<RequireAuth><Result /></RequireAuth>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}