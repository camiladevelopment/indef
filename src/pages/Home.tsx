import { Link } from 'react-router-dom'
import { Layout, DemoBadge } from '../components/Layout'

export function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="hero-copy">
          <DemoBadge />
          <p className="eyebrow">Seu indeferimento, explicado com clareza</p>
          <h1>Entenda a decisão e organize seus <em>próximos passos.</em></h1>
          <p className="lead">Conte o que aconteceu em um fluxo simples. O Indef organiza as informações para ajudar você a compreender a comunicação recebida.</p>
          <div className="actions">
            <Link className="button" to="/entrar">Iniciar uma análise <span>→</span></Link>
            <a className="text-link" href="#como-funciona">Ver como funciona</a>
          </div>
          <p className="safe-note">🔒 Seus dados merecem cuidado e privacidade.</p>
        </div>
        <div className="hero-visual" aria-label="Exemplo visual de análise">
          <div className="paper paper-back" />
          <div className="paper">
            <div className="paper-head"><span>✓</span><div><b>Análise organizada</b><small>Exemplo demonstrativo</small></div></div>
            <div className="line wide" /><div className="line" />
            <div className="insight"><b>Possível ponto de atenção</b><p>A comunicação e os documentos podem ser conferidos em conjunto.</p></div>
            <div className="line wide" /><div className="line short" />
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <span>✓ Linguagem simples</span><span>✓ Informações organizadas</span><span>✓ Próximos passos possíveis</span>
      </section>

      <section id="como-funciona" className="section centered">
        <p className="eyebrow">Como funciona</p>
        <h2>Mais clareza em poucos passos</h2>
        <p className="section-intro">Você conta sua situação. O Indef ajuda a estruturar as informações, sem promessas ou decisões automáticas.</p>
        <div className="feature-grid">
          <article><span className="number">01</span><div className="feature-icon">?</div><h3>Responda às perguntas</h3><p>Conte qual benefício solicitou e o que consta na comunicação.</p></article>
          <article><span className="number">02</span><div className="feature-icon">↥</div><h3>Reúna os documentos</h3><p>Veja quais arquivos podem ajudar a compreender o contexto.</p></article>
          <article><span className="number">03</span><div className="feature-icon">◎</div><h3>Visualize a organização</h3><p>Receba um resumo informativo e possibilidades para conferir.</p></article>
        </div>
      </section>

      <section className="disclaimer-block">
        <div className="disclaimer-icon">i</div>
        <div><h3>Uma ferramenta informativa</h3><p>O Indef não é um escritório de advocacia, não substitui atendimento oficial do INSS e não garante resultados. Para decisões sobre seu caso, consulte os canais oficiais ou um profissional habilitado.</p></div>
      </section>
    </Layout>
  )
}