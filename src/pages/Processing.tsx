import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DemoBadge, Layout, Stepper } from '../components/Layout'
import { analysisProvider } from '../services/analysis'

export function Processing() {
  const navigate = useNavigate()
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    analysisProvider.analyze([], [])
      .then(() => {
        if (active) {
          localStorage.setItem('indef-demo-completed', 'true')
          navigate('/analise/resultado/demo-2024-001', { replace: true })
        }
      })
      .catch(() => active && setError(true))
    return () => { active = false }
  }, [navigate])

  return (
    <Layout simple>
      <Stepper current={3} />
      <section className="processing-page">
        <DemoBadge />
        {error ? (
          <div className="error-state">
            <h1>Não foi possível concluir</h1>
            <p>Ocorreu um erro ao preparar a simulação. Tente novamente.</p>
            <button className="button" onClick={() => window.location.reload()}>Tentar novamente</button>
          </div>
        ) : (
          <>
            <div className="analysis-loader"><div /><div /><span>in</span></div>
            <h1>Organizando as informações...</h1>
            <p>Estamos preparando o resultado demonstrativo do seu caso.</p>
            <div className="processing-list"><span className="done">✓</span> Respostas organizadas <span className="dots">•••</span></div>
            <small>Isso levará apenas alguns segundos. Não feche esta página.</small>
          </>
        )}
      </section>
    </Layout>
  )
}
