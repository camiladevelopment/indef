import type { AnalysisCase, AnalysisResult } from '../types/domain'

export const DEMO_CASE: AnalysisCase = {
  id: 'demo',
  benefitType: 'Benefício por incapacidade temporária',
  protocol: 'SIMULAÇÃO-2025-001',
  status: 'completed',
  createdAt: '2025-05-20T10:30:00.000Z',
  isDemo: true,
}

export const DEMO_RESULT: AnalysisResult = {
  summary:
    'Nesta simulação, a pessoa informou que solicitou benefício por incapacidade temporária, realizou perícia e recebeu uma comunicação de indeferimento.',
  possibleReason:
    'O texto fictício da comunicação indica que pode não ter ficado demonstrada a incapacidade para o trabalho no período analisado. Esta é apenas uma leitura demonstrativa do texto informado, não uma conclusão sobre o caso.',
  identifiedInformation: [
    'Pedido relacionado a benefício por incapacidade temporária',
    'Perícia informada como realizada',
    'Comunicação de indeferimento recebida',
    'Atestado médico citado, sem leitura de conteúdo nesta demonstração',
  ],
  documentsToReview: [
    'Comunicação completa da decisão do INSS',
    'Atestados e relatórios médicos recentes',
    'Exames relacionados à condição informada',
    'Documentos que descrevam a atividade profissional exercida',
  ],
  possibleNextSteps: [
    'Conferir a íntegra da decisão no Meu INSS ou em canal oficial',
    'Organizar os documentos por data e verificar se estão legíveis',
    'Buscar orientação em canal oficial do INSS sobre prazos e serviços disponíveis',
    'Se necessário, procurar profissional habilitado para avaliar o caso concreto',
  ],
  disclaimer:
    'Esta análise é uma simulação informativa com dados fictícios. Não é parecer jurídico, decisão do INSS ou garantia de concessão de benefício.',
}

export const DEMO_HISTORY: AnalysisCase[] = [
  DEMO_CASE,
  {
    id: 'demo-rascunho',
    benefitType: 'Aposentadoria',
    status: 'draft',
    createdAt: '2025-05-18T14:00:00.000Z',
    isDemo: true,
  },
]