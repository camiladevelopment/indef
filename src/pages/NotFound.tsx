import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'

export function NotFound() {
  return <Layout><section className="page-section centered"><div className="empty-state"><span className="error-code">404</span><h1>Página não encontrada</h1><p>O endereço pode ter mudado ou não existe.</p><Link className="button" to="/">Voltar ao início</Link></div></section></Layout>
}
