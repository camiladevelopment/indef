import { Link } from 'react-router-dom'
import { Layout, DemoBadge } from '../components/Layout'
import { DEMO_HISTORY } from '../data/demo'

const statusLabel = { completed: 'Concluída', draft: 'Em preenchimento', processing: 'Processando', failed: 'Erro' }

export function Dashboard() {
  return (
    <Layout app>
      <section className="dashboard">
        <DemoBadge />
        <div className="dashboard-head">
          <div><p className="eyebrow">Olá, visitante</p><h1>Suas análises</h1><p>Acompanhe ou inicie uma organização de informações.</p></div>
          <Link className="button" to="/analise/nova">+ Nova análise</Link>
        </div>
        <div className="demo-callout"><b>Você está vendo dados fictícios</b><p>Os casos abaixo servem somente para demonstrar a interface do produto.</p></div>
        <div className="case-list">
          {DEMO_HISTORY.length === 0 ? (
            <div className="empty-state"><span>◇</span><h2>Nenhuma análise ainda</h2><p>Comece respondendo algumas perguntas sobre a comunicação recebida.</p></div>
          ) : DEMO_HISTORY.map((item) => (
            <article className="case-card" key={item.id}>
              <div className="case-icon">▤</div>
              <div className="case-main"><small>ANÁLISE {item.protocol && `• ${item.protocol}`}</small><h3>{item.benefitType}</h3><p>Criada em {new Intl.DateTimeFormat('pt-BR').format(new Date(item.createdAt))}</p></div>
              <span className={`status ${item.status}`}>{statusLabel[item.status]}</span>
              <Link aria-label={`Abrir ${item.benefitType}`} to={item.status === 'completed' ? '/analise/resultado/demo' : '/analise/perguntas'}>→</Link>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  )
}