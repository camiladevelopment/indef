import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { demoHistory } from '../data/demoCase'
import { DemoBadge, Layout } from '../components/Layout'

export function Dashboard() {
  const [showEmpty, setShowEmpty] = useState(false)
  const analyses = showEmpty ? [] : demoHistory
  return (
    <Layout>
      <section className="dashboard-head">
        <div className="container dashboard-title"><div><DemoBadge /><h1>Olá, Maria <span>👋</span></h1><p>Acompanhe suas análises e organize seus casos.</p></div><Link className="button" to="/nova-analise">+ Nova análise</Link></div>
      </section>
      <section className="dashboard-page">
        <div className="container">
          <div className="history-top"><div><h2>Minhas análises</h2><p>Casos demonstrativos salvos recentemente</p></div><button className="subtle-button" onClick={() => setShowEmpty(!showEmpty)}>{showEmpty ? 'Mostrar demonstrações' : 'Ver empty state'}</button></div>
          {analyses.length === 0 ? (
            <div className="empty-state"><div className="intro-icon"><Icon name="document" size={28} /></div><h3>Nenhuma análise por aqui</h3><p>Quando você iniciar uma análise, ela aparecerá nesta área.</p><Link className="button" to="/nova-analise">Iniciar primeira análise</Link></div>
          ) : (
            <div className="history-list">
              {analyses.map((analysis) => <article className="history-card" key={analysis.id}>
                <div className="history-icon"><Icon name={analysis.status === 'completed' ? 'check' : 'clock'} /></div>
                <div className="history-main"><div><span className="simulation-label">SIMULAÇÃO</span><h3>{analysis.benefit}</h3><p>{analysis.protocol} • {analysis.createdAt}</p></div><span className={`status status-${analysis.status}`}>{analysis.status === 'completed' ? 'Concluída' : 'Em rascunho'}</span></div>
                <Link aria-label={`Abrir ${analysis.benefit}`} to={analysis.status === 'completed' ? '/analise/resultado/demo-2024-001' : '/analise/perguntas'}><Icon name="arrow" /></Link>
              </article>)}
            </div>
          )}
          <div className="dashboard-info"><Icon name="lock" /><p><strong>Seus dados, suas escolhas</strong><br />No produto real, você poderá gerenciar e excluir suas informações a qualquer momento.</p></div>
        </div>
      </section>
    </Layout>
  )
}
