import { Link } from 'react-router-dom'
import { DemoBadge, Layout } from '../components/Layout'
import { Icon } from '../components/Icon'

export function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <DemoBadge />
            <h1>Entenda melhor o <em>indeferimento</em> do seu benefício.</h1>
            <p>Responda algumas perguntas, organize as informações do seu caso e descubra caminhos possíveis de forma simples e acolhedora.</p>
            <div className="hero-actions">
              <Link className="button" to="/nova-analise">Iniciar nova análise <Icon name="arrow" /></Link>
              <Link className="text-link" to="/analise/perguntas">Testar caso demonstrativo</Link>
            </div>
            <small><Icon name="lock" size={16} /> Seus dados devem ser tratados com privacidade e segurança.</small>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="sun" />
            <div className="visual-card card-back">
              <span className="fake-line short" /><span className="fake-line" /><span className="fake-line medium" />
            </div>
            <div className="visual-card card-front">
              <div className="paper-icon"><Icon name="document" size={36} /></div>
              <span className="fake-line medium" /><span className="fake-line" /><span className="fake-line short" />
              <div className="success-line"><Icon name="check" size={17} /> Informações organizadas</div>
            </div>
            <div className="float-icon"><Icon name="sparkle" /></div>
          </div>
        </div>
      </section>

      <section className="how">
        <div className="container">
          <div className="section-heading"><span>COMO FUNCIONA</span><h2>Clareza em cada etapa</h2><p>Um caminho guiado para você compreender melhor as informações do seu caso.</p></div>
          <div className="feature-grid">
            <article><div className="number">01</div><div className="feature-icon coral"><Icon name="document" /></div><h3>Conte sobre o caso</h3><p>Responda perguntas simples sobre seu pedido e a decisão recebida.</p></article>
            <article><div className="number">02</div><div className="feature-icon yellow"><Icon name="upload" /></div><h3>Reúna documentos</h3><p>Veja quais documentos podem ajudar a organizar melhor as informações.</p></article>
            <article><div className="number">03</div><div className="feature-icon green"><Icon name="sparkle" /></div><h3>Receba uma análise</h3><p>Consulte um resumo informativo, pontos de atenção e próximos passos.</p></article>
          </div>
        </div>
      </section>

      <section className="trust">
        <div className="container trust-grid">
          <div><span className="eyebrow">FEITO PARA ACOLHER</span><h2>Informação clara,<br />sem juridiquês.</h2></div>
          <div className="trust-copy"><p>Sabemos que receber um indeferimento pode gerar dúvidas e insegurança. O Indef ajuda a organizar informações para que você possa tomar decisões mais conscientes.</p><div className="inline-notice"><Icon name="info" /><span><strong>Importante:</strong> oferecemos conteúdo informativo. Não somos um escritório de advocacia e não garantimos resultados.</span></div></div>
        </div>
      </section>
    </Layout>
  )
}
