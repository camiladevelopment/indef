import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Layout, Notice } from '../components/Layout'
import { isSupabaseConfigured, supabase } from '../services/supabase'

export function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleLogin(event: FormEvent) {
    event.preventDefault()
    if (!isSupabaseConfigured || !supabase) {
      setMessage('Configure o Supabase ou use o acesso de demonstração abaixo.')
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/area` } })
    setLoading(false)
    setMessage(error ? 'Não foi possível enviar o link. Tente novamente.' : 'Enviamos um link seguro para o seu e-mail.')
  }

  return (
    <Layout simple>
      <section className="auth-page">
        <div className="auth-card">
          <Link className="back-link" to="/">← Voltar ao início</Link>
          <div className="auth-icon"><Icon name="user" size={28} /></div>
          <h1>Acesse sua conta</h1>
          <p>Entre para acompanhar e salvar suas análises.</p>
          <form onSubmit={handleLogin}>
            <label htmlFor="email">Seu e-mail</label>
            <input id="email" type="email" placeholder="voce@exemplo.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <button className="button full" disabled={loading}>{loading ? <><span className="mini-spinner" /> Enviando...</> : 'Receber link de acesso'}</button>
          </form>
          {message && <p className="form-message" role="status">{message}</p>}
          <div className="divider"><span>ou</span></div>
          <button className="button button-outline full" onClick={() => navigate('/area')}>Acessar demonstração</button>
          <Notice><strong>Ambiente demonstrativo</strong><br />O acesso de demonstração usa somente dados fictícios.</Notice>
        </div>
      </section>
    </Layout>
  )
}
