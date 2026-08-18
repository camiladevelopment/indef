import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Icon } from './Icon'

export function DemoBadge() {
  return <span className="demo-badge"><span /> Modo demonstração</span>
}

export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Indef, início">in<span>def</span><i>.</i></Link>
        <nav aria-label="Navegação principal">
          <NavLink to="/entrar"><Icon name="user" size={18} /> Minha área</NavLink>
          <Link className="button button-small" to="/nova-analise">Nova análise</Link>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div><span className="brand brand-light">in<span>def</span><i>.</i></span><p>Informação para decisões mais conscientes.</p></div>
        <p className="footer-note">O Indef é uma ferramenta informativa e não substitui atendimento oficial ou orientação jurídica.</p>
      </div>
    </footer>
  )
}

export function Layout({ children, simple = false }: { children: ReactNode; simple?: boolean }) {
  return (
    <div className="app-shell">
      <Header />
      <main>{children}</main>
      {!simple && <Footer />}
    </div>
  )
}

export function Stepper({ current }: { current: number }) {
  const steps = ['Seu caso', 'Documentos', 'Análise', 'Resultado']
  return (
    <div className="stepper-wrap">
      <div className="stepper" aria-label={`Etapa ${current} de 4`}>
        {steps.map((step, index) => {
          const number = index + 1
          return (
            <div className={`step ${number <= current ? 'active' : ''}`} key={step}>
              <div className="step-mark">{number < current ? <Icon name="check" size={16} /> : number}</div>
              <span>{step}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="notice"><Icon name="info" size={21} /><div>{children}</div></div>
}
