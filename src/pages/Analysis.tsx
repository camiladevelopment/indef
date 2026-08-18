import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Layout, DemoBadge, Stepper } from '../components/Layout'
import { DEMO_RESULT } from '../data/demo'

const questions = [
  {
    title: 'Qual benefício foi solicitado?',
    hint: 'Escolha a opção mais próxima do pedido informado na comunicação.',
    options: ['Benefício por incapacidade temporária', 'Aposentadoria', 'BPC / LOAS', 'Pensão por morte', 'Outro benefício'],
  },
  {
    title: 'Você recebeu uma comunicação de indeferimento?',
    hint: 'Pode ser uma carta, notificação no Meu INSS ou resultado do pedido.',
    options: ['Sim, tenho a comunicação', 'Sim, mas não tenho acesso agora', 'Ainda não sei'],
  },
  {
    title: 'O que aconteceu durante a solicitação?',
    hint: 'Nesta simulação, selecione a alternativa que melhor representa o cenário.',
    options: ['Realizei uma perícia', 'Enviei documentos pelo Meu INSS', 'Fui a uma agência', 'Não houve outra etapa'],
  },
]

export function NewAnalysis() {
  return (
    <Layout app>
      <section className="flow-page narrow">
        <DemoBadge />
        <div className="intro-icon">✦</div>
        <h1>Vamos entender o que aconteceu?</h1>
        <p className="lead">Você responderá perguntas simples e poderá selecionar documentos. Leva cerca de 5 minutos.</p>
        <div className="expect-list">
          <div><span>1</span><p><b>Conte sobre o pedido</b><small>Benefício e comunicação recebida</small></p></div>
          <div><span>2</span><p><b>Adicione documentos</b><small>Apenas uma simulação nesta versão</small></p></div>
          <div><span>3</span><p><b>Veja as informações organizadas</b><small>Sem decisões ou garantias</small></p></div>
        </div>
        <div className="info-box">Esta experiência usa um caso fictício. Nenhum documento será enviado ou analisado.</div>
        <Link className="button full" to="/analise/perguntas">Começar perguntas <span>→</span></Link>
        <Link className="text-link centered-link" to="/app">Voltar para minhas análises</Link>
      </section>
    </Layout>
  )
}

export function Questions() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('indef_demo_answers') || '[]') as string[] }
    catch { return [] }
  })
  const question = questions[step]
  const selected = answers[step]

  function next() {
    localStorage.setItem('indef_demo_answers', JSON.stringify(answers))
    if (step === questions.length - 1) navigate('/analise/documentos')
    else setStep(step + 1)
  }

  return (
    <Layout app>
      <section className="flow-page">
        <DemoBadge /><Stepper current={1} />
        <div className="question-count">Pergunta {step + 1} de {questions.length}</div>
        <div className="progress"><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
        <h1>{question.title}</h1>
        <p>{question.hint}</p>
        <div className="options" role="radiogroup" aria-label={question.title}>
          {question.options.map((option) => (
            <label className={selected === option ? 'option selected' : 'option'} key={option}>
              <input type="radio" name={`question-${step}`} checked={selected === option} onChange={() => {
                const copy = [...answers]
                copy[step] = option
                setAnswers(copy)
              }} />
              <span className="radio" />{option}
            </label>
          ))}
        </div>
        <div className="flow-actions">
          <button className="button secondary" onClick={() => step === 0 ? navigate('/analise/nova') : setStep(step - 1)}>← Voltar</button>
          <button className="button" disabled={!selected} onClick={next}>{step === questions.length - 1 ? 'Ir para documentos' : 'Continuar'} →</button>
        </div>
      </section>
    </Layout>
  )
}

export function Documents() {
  const navigate = useNavigate()
  const [files, setFiles] = useState<string[]>([])
  const [error, setError] = useState('')

  function selectFiles(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files || [])
    const invalid = selectedFiles.find((file) => file.size > 10 * 1024 * 1024)
    if (invalid) {
      setError(`“${invalid.name}” ultrapassa o limite de 10 MB.`)
      return
    }
    setError('')
    setFiles(selectedFiles.map((file) => file.name))
  }

  return (
    <Layout app>
      <section className="flow-page">
        <DemoBadge /><Stepper current={2} />
        <h1>Adicione os documentos que você tem</h1>
        <p>Na versão futura, eles ajudarão a contextualizar as informações. Nesta demonstração, arquivos são apenas listados e não são enviados.</p>
        <label className="upload-zone">
          <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={selectFiles} />
          <span className="upload-icon">↥</span><b>Selecione arquivos</b>
          <small>PDF, JPG ou PNG • até 10 MB por arquivo</small>
        </label>
        {error && <div className="error-box" role="alert">{error}</div>}
        {files.length > 0 && <div className="file-list">{files.map((file) => <div key={file}><span>▤</span><p><b>{file}</b><small>Selecionado apenas para demonstração</small></p><button aria-label={`Remover ${file}`} onClick={() => setFiles(files.filter((name) => name !== file))}>×</button></div>)}</div>}
        <div className="privacy-note"><b>🔒 Seus arquivos não sairão deste dispositivo</b><p>O processamento de documentos ainda não está ativo no modo demonstração.</p></div>
        <div className="flow-actions">
          <Link className="button secondary" to="/analise/perguntas">← Voltar</Link>
          <button className="button" onClick={() => navigate('/analise/processando')}>Continuar {files.length === 0 && 'sem arquivos'} →</button>
        </div>
      </section>
    </Layout>
  )
}

export function Processing() {
  const navigate = useNavigate()
  const timeout = useRef<number | undefined>(undefined)
  useEffect(() => {
    timeout.current = window.setTimeout(() => navigate('/analise/resultado/demo'), 2600)
    return () => window.clearTimeout(timeout.current)
  }, [navigate])

  return (
    <Layout app>
      <section className="processing">
        <DemoBadge /><Stepper current={3} />
        <div className="spinner" aria-hidden="true"><span>✦</span></div>
        <h1>Organizando as informações…</h1>
        <p>Estamos preparando a visualização do caso fictício.</p>
        <div className="processing-list"><span className="done">✓</span> Respostas organizadas<br/><span className="pulse">•</span> Preparando resumo demonstrativo<br/><span>○</span> Montando próximos passos</div>
        <div className="info-box">Simulação: não há IA, leitura de arquivos ou análise previdenciária em execução.</div>
        <Link className="text-link" to="/analise/resultado/demo">Ver resultado agora</Link>
      </section>
    </Layout>
  )
}

export function Result() {
  const result = DEMO_RESULT
  return (
    <Layout app>
      <section className="result-page">
        <DemoBadge /><Stepper current={4} />
        <div className="result-hero"><div className="result-check">✓</div><div><p className="eyebrow">Análise demonstrativa concluída</p><h1>Organizamos as informações do caso</h1><p>Confira os pontos abaixo com atenção.</p></div></div>
        <div className="result-warning"><b>Este resultado é uma simulação</b><p>Todo o conteúdo desta tela foi escrito para demonstrar a experiência. Não é uma regra do INSS nem análise do seu caso.</p></div>
        <ResultCard number="01" title="Resumo do caso"><p>{result.summary}</p></ResultCard>
        <ResultCard number="02" title="Possível motivo mencionado"><div className="highlight"><b>Ponto para conferir</b><p>{result.possibleReason}</p></div></ResultCard>
        <ResultCard number="03" title="Informações identificadas"><CheckList items={result.identifiedInformation} /></ResultCard>
        <ResultCard number="04" title="Documentos que merecem conferência"><CheckList items={result.documentsToReview} document /></ResultCard>
        <ResultCard number="05" title="Próximos passos possíveis"><ol className="next-list">{result.possibleNextSteps.map((item) => <li key={item}>{item}</li>)}</ol></ResultCard>
        <div className="legal-warning"><span>i</span><p><b>Importante</b>{result.disclaimer}</p></div>
        <div className="flow-actions result-actions"><Link className="button secondary" to="/app">Ver minhas análises</Link><Link className="button" to="/analise/nova">Iniciar nova análise</Link></div>
      </section>
    </Layout>
  )
}

function ResultCard({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <article className="result-card"><header><span>{number}</span><h2>{title}</h2></header><div className="result-content">{children}</div></article>
}

function CheckList({ items, document = false }: { items: string[]; document?: boolean }) {
  return <ul className="check-list">{items.map((item) => <li key={item}><span>{document ? '▤' : '✓'}</span>{item}</li>)}</ul>
}