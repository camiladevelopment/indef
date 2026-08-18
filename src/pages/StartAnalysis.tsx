import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { DemoBadge, Layout, Notice } from '../components/Layout'

export function StartAnalysis() {
  return (
    <Layout>
      <section className="page-section centered">
        <div className="narrow">
          <DemoBadge />
          <div className="intro-icon"><Icon name="document" size={30} /></div>
          <h1>Vamos entender o seu caso?</h1>
          <p className="lead">Você responderá algumas perguntas sobre o benefício e a comunicação de indeferimento. Leva cerca de 5 minutos.</p>
          <div className="prep-card">
            <h3>Se possível, tenha por perto:</h3>
            <ul className="check-list">
              <li><Icon name="check" /> A comunicação de decisão do INSS</li>
              <li><Icon name="check" /> O número do benefício ou protocolo</li>
              <li><Icon name="check" /> Documentos relacionados ao pedido</li>
            </ul>
          </div>
          <Notice>Nesta versão de demonstração, nenhuma informação real é necessária. Use somente os dados fictícios sugeridos.</Notice>
          <Link className="button full-mobile" to="/analise/perguntas">Começar perguntas <Icon name="arrow" /></Link>
        </div>
      </section>
    </Layout>
  )
}
