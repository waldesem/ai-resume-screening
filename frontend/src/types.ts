export type Colors = "error" | "success" | "warning" | "info" | "secondary";

export interface Alert {
  title: string;
  description?: string;
  color: Colors;
}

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
}

interface Education {
  educationType: string;
  institutionName?: string;
  beginYear?: number;
  endYear?: number;
  specialty?: string;
}

interface Expirience {
  name: string;
  beginDate: string;
  endDate?: string;
  currentJob?: boolean;
  position: string;
  address?: string;
  activityType?: string;
  possibilityContactEmployer?: boolean;
  fireReason?: string;
}

interface Names {
  lastNameBeforeChange?: string;
  firstNameBeforeChange?: string;
  midNameBeforeChange?: string;
  changed?: string;
  reason?: string;
}

interface Organizations {
  name: string;
  activity: string;
  inn?: string;
}

export interface Conditions {
  education: Education[];
  experience: Expirience[];
  nameWasChanged: Names[];
  organizations: Organizations[];
}

export interface Data {
  positionName: string;
  department?: string;
  lastName: string;
  firstName: string;
  midName?: string;
  birthday: string;
  birthplace?: string;
  citizen: string;
  hasAdditionalCitizenship?: boolean;
  additionalCitizenship?: string;
  hasSnils?: boolean;
  snils?: string;
  hasInn?: boolean;
  inn?: string;
  maritalStatus?: string;
  regAddress?: string;
  validAddress?: string;
  contactPhone?: string;
  email?: string;
  passportSerial?: string;
  passportNumber?: string;
  passportIssuedBy?: string;
  hasNameChanged?: boolean;
  hasJob?: boolean;
  noJobReason?: string;
  passportIssueDate?: string;
  statusDate?: string;
}

export interface Items {
  key: string;
  label: string;
  foo?: (text: string) => string;
  attr?: string;
}

export interface Schemas {
  key?: keyof Data | keyof Conditions;
  keys?: (keyof Data)[];
  label?: string;
  foo?: (text: string) => string;
  attr?: string;
  items?: Items[];
}
