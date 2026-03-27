
export type ActivityType = 'examen' | 'aula' | 'esforç';
export type Cycle = 'CS';

export interface Criterion {
  id: string; 
  description: string;
  whatIsWorked?: string;
  activities?: string[];
}

export interface Competency {
  id: string;
  title: string;
  description: string;
  criteria: Criterion[];
  color: string;
}

export interface Activity {
  id: string;
  name: string;
  unit: string;
  type: ActivityType;
  categoryTag?: string;
  weight: number | null;
  linkedCriteriaIds: string[];
}

export interface Student {
  id: string;
  name: string;
}

export interface Grade {
  studentId: string;
  activityId: string;
  value: number;
}

export interface AssessmentRecord {
  studentId: string;
  criterionId: string;
  cycle: Cycle;
  grade: number;
  trimester: 1 | 2 | 3;
  area: string;
  teacher: string;
  note: string;
}

export interface GlobalWeights {
  examen: number;
  aula: number;
  esforç: number;
}

export interface AppSettings {
  googleSheetUrl: string;
  lastSync: string | null;
  globalWeights: GlobalWeights;
}

export interface AppData {
  students: Student[];
  activities: Activity[];
  grades: Grade[];
  assessments: AssessmentRecord[];
  settings: AppSettings;
}
