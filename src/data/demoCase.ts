import type { AnalysisCase } from '../types'

export const demoCase: AnalysisCase = {
  id: 'demo-2024-001',
  benefit: 'Benefício por incapacidade temporária',
  protocol: 'SIMULAÇÃO-2024-001',
  createdAt: '18 de outubro de 2024',
  status: 'completed',
  isDemo: true,
  answers: [
    {
      questionId: 'benefit',
      question: 'Qual benefício foi solicitado?',
      answer: 'Benefício por incapacidade temporária',
    },
    {
      questionId: 'notice',
      question: 'Você recebeu a comunicação de decisão?',
      answer: 'Sim, tenho acesso à comunicação',
    },
    {
      questionId: 'reason',
      question: 'Qual motivo aparece na comunicação?',
      answer: 'Não constatação de incapacidade laborativa',
    },
    {
      questionId: 'documents',
      question: 'Você apresentou documentos médicos?',
      answer: 'Sim, apresentei atestados e exames',
    },
  ],
  result: {
    summary:
      'Nesta simulação, a pessoa solicitou um benefício por incapacidade temporária e informou ter apresentado atestados e exames. A comunicação indica que a incapacidade para o trabalho não teria sido constatada.',
    possibleReason:
      'Com base somente nas respostas fictícias, a decisão pode estar relacionada à avaliação da incapacidade no momento da perícia. Esta é uma hipótese demonstrativa, não uma conclusão sobre um caso real.',
    identified: [
      'Comunicação de decisão disponível',
      'Realização de avaliação médico-pericial',
      'Existência de atestados e exames apresentados',
    ],
    documents: [
      'Comunicação de decisão completa',
      'Laudo médico atualizado com limitações funcionais',
      'Exames e relatórios citados no atendimento',
      'Comprovantes do vínculo e da atividade exercida',
    ],
    nextSteps: [
      'Conferir se os dados e documentos considerados estão corretos',
      'Consultar os canais oficiais do Meu INSS sobre as opções disponíveis',
      'Buscar orientação profissional se houver dúvida sobre o caso concreto',
    ],
  },
}

export const demoHistory = [
  demoCase,
  {
    ...demoCase,
    id: 'demo-2024-000',
    benefit: 'Aposentadoria por idade',
    protocol: 'SIMULAÇÃO-2024-000',
    createdAt: '02 de setembro de 2024',
    status: 'draft' as const,
  },
]
