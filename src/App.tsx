import { Navigate, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { StartAnalysis } from './pages/StartAnalysis'
import { Questions } from './pages/Questions'
import { Documents } from './pages/Documents'
import { Processing } from './pages/Processing'
import { Result } from './pages/Result'
import { Dashboard } from './pages/Dashboard'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/entrar" element={<Login />} />
      <Route path="/nova-analise" element={<StartAnalysis />} />
      <Route path="/analise/perguntas" element={<Questions />} />
      <Route path="/analise/documentos" element={<Documents />} />
      <Route path="/analise/processando" element={<Processing />} />
      <Route path="/analise/resultado/demo-2024-001" element={<Result />} />
      <Route path="/area" element={<Dashboard />} />
      <Route path="/resultado" element={<Navigate to="/analise/resultado/demo-2024-001" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
