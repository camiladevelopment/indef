export type AnalysisStatus = 'draft' | 'processing' | 'completed' | 'failed'

export interface AnalysisSummary {
  id: string
  benefit: string
  protocol: string
  createdAt: string
  status: AnalysisStatus
  isDemo: boolean
}

export interface GuidedAnswer {
  questionId: string
  question: string
  answer: string
}

export interface AnalysisResult {
  summary: string
  possibleReason: string
  identified: string[]
  documents: string[]
  nextSteps: string[]
}

export interface AnalysisCase extends AnalysisSummary {
  answers: GuidedAnswer[]
  result: AnalysisResult
}
