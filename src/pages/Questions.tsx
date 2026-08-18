import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DemoBadge, Layout, Stepper } from '../components/Layout'
import { Icon } from '../components/Icon'
import { demoCase } from '../data/demoCase'

const questions = [
  {
    title: 'Qual benefício foi solicitado?',
    helper: 'Selecione a opção que aparece no pedido.',
    options: ['Benefício por incapacidade temporária', 'Aposentadoria por idade', 'Benefício assistencial (BPC)', 'Outro benefício'],
    demo: 0,
  },
  {
    title: 'Você recebeu a comunicação de decisão?',
    helper: 'Ela costuma estar disponível no Meu INSS.',
    options: ['Sim, tenho acesso à comunicação', 'Recebi, mas não consigo acessar agora', 'Ainda não recebi'],
    demo: 0,
  },
  {
    title: 'Qual motivo aparece na comunicação?',
    helper: 'Não interprete o texto: escolha apenas a opção mais parecida.',
    options: ['Não constatação de incapacidade laborativa', 'Falta de qualidade de segurado', 'Carência não cumprida', 'Não sei informar'],
    demo: 0,
  },
  {
    title: 'Você apresentou documentos médicos?',
    helper: 'Considere os documentos enviados ou levados ao atendimento.',
    options: ['Sim, apresentei atestados e exames', 'Apresentei somente um atestado', 'Não apresentei', 'Não se aplica'],
    demo: 0,
  },
]

export function Questions() {
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>(questions.map((question) => question.demo))
  const question = questions[index]

  function next() {
    if (index < questions.length - 1) {
      setIndex(index + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      sessionStorage.setItem('indef-demo-answers', JSON.stringify(demoCase.answers))
      navigate('/analise/documentos')
    }
  }

  return (
    <Layout simple>
      <Stepper current={1} />
      <section className="flow-section">
        <div className="flow-card">
          <div className="question-top"><DemoBadge /><span>PERGUNTA {index + 1} DE {questions.length}</span></div>
          <div className="progress"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
          <h1>{question.title}</h1>
          <p>{question.helper}</p>
          <div className="options" role="radiogroup" aria-label={question.title}>
            {question.options.map((option, optionIndex) => (
              <label className={`option ${answers[index] === optionIndex ? 'selected' : ''}`} key={option}>
                <input type="radio" name={`question-${index}`} checked={answers[index] === optionIndex} onChange={() => setAnswers(answers.map((answer, answerIndex) => answerIndex === index ? optionIndex : answer))} />
                <span className="radio" /><span>{option}</span>
              </label>
            ))}
          </div>
          <div className="flow-actions">
            <button className="button button-ghost" onClick={() => index === 0 ? navigate('/nova-analise') : setIndex(index - 1)}>← Voltar</button>
            <button className="button" onClick={next}>{index === questions.length - 1 ? 'Ir para documentos' : 'Continuar'} <Icon name="arrow" /></button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
