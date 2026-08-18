import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DemoBadge } from '../components/Layout'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

export function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  function enterDemo() {
    localStorage.setItem('indef_demo_session', 'true')
    navigate('/app')
  }

  async function signIn(event: FormEvent) {
    event.preventDefault()
    if (!supabase) {
      setMessage('A autenticação real ainda não foi configurada neste ambiente. Use a demonstração.')
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/app` },
    })
    setLoading(false)
    setMessage(error ? 'Não foi possível enviar o acesso. Tente novamente.' : 'Enviamos um link de acesso para seu e-mail.')
  }

  return (
    <main className="auth-page">
      <Link className="brand" to="/">in<span>def</span><i>.</i></Link>
      <section className="auth-card">
        <DemoBadge />
        <h1>Acesse sua área</h1>
        <p>Entre para acompanhar suas análises ou explore a versão demonstrativa.</p>
        <button className="button demo-button" onClick={enterDemo}>Explorar caso fictício <span>→</span></button>
        <div className="divider"><span>ou acesse por e-mail</span></div>
        <form onSubmit={signIn}>
          <label htmlFor="email">Seu e-mail</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@exemplo.com" required />
          <button className="button secondary full" disabled={loading}>{loading ? 'Enviando…' : 'Receber link de acesso'}</button>
        </form>
        {!isSupabaseConfigured && <p className="config-note">Autenticação real indisponível no preview sem variáveis do Supabase.</p>}
        {message && <div className="feedback" role="status">{message}</div>}
        <p className="fine-print">Ao continuar, você concorda com o uso responsável das informações fornecidas.</p>
      </section>
    </main>
  )
}