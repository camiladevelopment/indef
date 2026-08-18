import type { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export function DemoBadge() {
  return <span className="demo-badge">● Modo demonstração</span>
}

export function Layout({ children, app = false }: { children: ReactNode; app?: boolean }) {
  const navigate = useNavigate()
  const signedIn = localStorage.getItem('indef_demo_session') === 'true'

  async function leave() {
    localStorage.removeItem('indef_demo_session')
    await supabase?.auth.signOut()
    navigate('/')
  }

  return (
    <div className="site-shell">
      <header className="header">
        <Link className="brand" to="/" aria-label="Indef, página inicial">
          in<span>def</span><i>.</i>
        </Link>
        <nav aria-label="Navegação principal">
          {app || signedIn ? (
            <>
              <NavLink to="/app">Minhas análises</NavLink>
              <button className="link-button" onClick={() => void leave()}>Sair</button>
            </>
          ) : (
            <>
              <a href="/#como-funciona">Como funciona</a>
              <Link to="/entrar">Entrar</Link>
              <Link className="button small" to="/entrar">Começar agora</Link>
            </>
          )}
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <div className="brand footer-brand">indef.</div>
        <p>Informação para você entender melhor seus próximos passos.</p>
        <p className="fine-print">O Indef não substitui atendimento oficial do INSS ou orientação profissional.</p>
      </footer>
    </div>
  )
}

export function Stepper({ current }: { current: number }) {
  const names = ['Perguntas', 'Documentos', 'Análise', 'Resultado']
  return (
    <div className="stepper" aria-label={`Etapa ${current} de 4`}>
      {names.map((name, index) => (
        <div className={index + 1 <= current ? 'step active' : 'step'} key={name}>
          <span>{index + 1 < current ? '✓' : index + 1}</span>
          <small>{name}</small>
        </div>
      ))}
    </div>
  )
}