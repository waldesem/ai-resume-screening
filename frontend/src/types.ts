interface Check {
  title: string;
  description: string;
}

export interface Checks {
  high: Check[];
  medium: Check[];
  low: Check[];
}

export interface CheckAnalysis {
  items: Checks;
  summary: string;
}

interface Risk {
  title: string;
  description: string;
}

export interface Risks {
  high: Risk[];
  medium: Risk[];
  low: Risk[];
}

export interface RiskAnalysis {
  items: Risks;
  summary: string;
}

export interface PersonData {
  fullname: string;
  position: string;
  department?: string;
}

export interface ScreeningReport {
  generated_at: string;
  model: string;
  candidate: PersonData;
  checks: CheckAnalysis;
  risks: RiskAnalysis;
  error: string;
}
