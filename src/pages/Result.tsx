import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { demoCase } from '../data/demoCase'
import { DemoBadge, Layout, Notice, Stepper } from '../components/Layout'

function ResultSection({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return <section className="result-section"><div className="result-title"><span>{number}</span><h2>{title}</h2></div>{children}</section>
}

export function Result() {
  const result = demoCase.result
  return (
    <Layout>
      <Stepper current={4} />
      <div className="result-hero">
        <div className="container result-heading">
          <div><DemoBadge /><h1>Sua análise está pronta</h1><p>{demoCase.benefit} • Protocolo {demoCase.protocol}</p></div>
          <Link className="button button-light" to="/area">Ver minhas análises</Link>
        </div>
      </div>
      <section className="result-page">
        <div className="container result-grid">
          <div className="result-main">
            <Notice><strong>Resultado simulado:</strong> este conteúdo usa dados fictícios para demonstrar a futura experiência. Não é uma decisão ou orientação para um caso real.</Notice>
            <ResultSection number="01" title="Resumo do caso"><p>{result.summary}</p></ResultSection>
            <ResultSection number="02" title="Possível motivo do indeferimento"><div className="highlight-box"><Icon name="info" /><p>{result.possibleReason}</p></div></ResultSection>
            <ResultSection number="03" title="Informações identificadas"><ul className="result-list checked">{result.identified.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul></ResultSection>
            <ResultSection number="04" title="Documentos para conferir"><p>Vale verificar se estes documentos estão legíveis, atualizados e relacionados ao pedido:</p><ul className="document-list">{result.documents.map((item) => <li key={item}><Icon name="document" /><span>{item}</span></li>)}</ul></ResultSection>
            <ResultSection number="05" title="Próximos passos possíveis"><div className="next-list">{result.nextSteps.map((item, index) => <div key={item}><span>{index + 1}</span><p>{item}</p></div>)}</div></ResultSection>
            <div className="legal-card"><Icon name="info" /><div><strong>Esta análise tem caráter exclusivamente informativo</strong><p>Não substitui orientação jurídica, atendimento oficial do INSS ou avaliação individual por profissional habilitado. Não há garantia de concessão do benefício.</p></div></div>
          </div>
          <aside className="result-aside">
            <div className="aside-card"><h3>Sobre esta análise</h3><dl><div><dt>Tipo</dt><dd>Simulação</dd></div><div><dt>Data</dt><dd>{demoCase.createdAt}</dd></div><div><dt>Status</dt><dd className="status-complete">Concluída</dd></div></dl></div>
            <div className="aside-card action-card"><h3>Quer analisar outro caso?</h3><p>Comece um novo fluxo com informações diferentes.</p><Link className="button full" to="/nova-analise">Nova análise <Icon name="arrow" /></Link></div>
          </aside>
        </div>
      </section>
    </Layout>
  )
}
