import { demoCase } from '../data/demoCase'
import type { AnalysisCase, GuidedAnswer } from '../types'

export interface AnalysisProvider {
  analyze(answers: GuidedAnswer[], documentNames: string[]): Promise<AnalysisCase>
}

class DemoAnalysisProvider implements AnalysisProvider {
  async analyze(answers: GuidedAnswer[], documentNames: string[]) {
    void answers
    void documentNames
    await new Promise((resolve) => window.setTimeout(resolve, 1200))
    return demoCase
  }
}

// A implementação real poderá chamar uma Edge Function/API sem acoplar IA às telas.
export const analysisProvider: AnalysisProvider = new DemoAnalysisProvider()
