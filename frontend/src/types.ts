export interface CardFields<T> {
  title: string;
  description: (row: T) => string;
}

export type Severity = "high" | "medium" | "low";

export type Risk = "low" | "medium" | "high" | "unknown";

export interface ContradictionCounts {
  high?: number;
  medium?: number;
  low?: number;
}

export interface ContradictionItem {
  severity?: Severity | string;
  title?: string;
  description?: string;
}

export interface Contradictions {
  counts?: ContradictionCounts;
  items?: ContradictionItem[];
  summary?: string;
}

export interface CandidateFacts {
  full_name?: string;
  position_name?: string;
  department?: string;
  age?: number | null;
  career_start?: string | null;
  total_seniority?: number | null;
  education_count?: number;
  experience_count?: number;
}

export interface Fit {
  risk?: Risk | string;
  score?: number | null;
  summary?: string;
  descriptions?: string[];
  confidence?: string | null;
}

export interface AnalysisError {
  stage?: string;
  message?: string;
}

export interface ScreeningReport {
  generated_at?: string;
  model?: string;
  candidate?: CandidateFacts;
  contradictions?: Contradictions;
  fit?: Fit;
  recommendation?: string;
  analysis_errors?: AnalysisError[];
}
