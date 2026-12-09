export type Level = "high" | "medium" | "low";

export interface Contradiction {
  title: string;
  description: string;
  severity: Level;
}

export interface Contradictions {
  contradictions: Contradiction[];
  summary: string;
}

export interface Risk {
  level: Level;
  title: string;
  description: string;
}

export interface Risks {
  risks: Risk[];
  summary: string;
  score: string;
  confidence: Level;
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
  contradictions: Contradictions;
  risks: Risks;
  error: string;
}
