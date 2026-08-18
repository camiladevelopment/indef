export type CaseStatus = 'draft' | 'processing' | 'completed' | 'failed'

export interface AnalysisCase {
  id: string
  benefitType: string
  protocol?: string
  status: CaseStatus
  createdAt: string
  isDemo: boolean
}

export interface GuidedAnswer {
  questionId: string
  value: string
}

export interface AnalysisResult {
  summary: string
  possibleReason: string
  identifiedInformation: string[]
  documentsToReview: string[]
  possibleNextSteps: string[]
  disclaimer: string
}

/** Contrato para provedores futuros. A demo não implementa inferência nem decisão. */
export interface AnalysisProvider {
  analyze(caseId: string): Promise<AnalysisResult>
}