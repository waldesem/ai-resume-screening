export interface CardFields<T> {
  title: string;
  description: (row: T) => string;
}

export type Severity = "high" | "medium" | "low";

export interface ContradictionAnalysis {
  title: string;
  description: string;
  severity: Severity;
}

export interface Contradictions {
  contradictions?: ContradictionAnalysis[];
  summary: string;
}

export type Risk = "low" | "medium" | "high";

export type Confidence = "high" | "medium" | "low";

export interface RiskAnalysis {
  risk: Risk | [];
  score?: number | null;
  title: string;
  description: string;
  confidence?: string | null;
}

export interface Risks {
  risks: RiskAnalysis[];
  summary: string;
  score?: number | null;
  confidence: Confidence;
}

export interface CandidateFacts {
  fullName: string;
  positionName: string;
  department?: string;
}

export interface ScreeningReport {
  generated_at: string;
  model: string;
  candidate: CandidateFacts;
  contradictions?: Contradictions;
  risks: Risks;
  analysis_errors?: AnalysisError[];
}

export interface AnalysisError {
  stage?: string;
  message?: string;
}
