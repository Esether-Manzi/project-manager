export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: 'Aketch' | 'Esether' | 'Both';
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  progress: number;  // 0 to 100
  status: 'Todo' | 'In Progress' | 'Review' | 'Done';
  phase: ProjectPhase;
  dependencies?: string[]; // array of Task IDs
  notes?: string;
}

export type ProjectPhase = 
  | 'Phase 1: Requirements & Data (Mar-Apr)'
  | 'Phase 2: ML Model & Design (Apr-May)'
  | 'Phase 3: Development (May-Jul)'
  | 'Phase 4: Validation & Feedback (Aug)'
  | 'Phase 5: Documentation & Submission (Sep)';

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  completed: boolean;
  tasksCount: number;
  completedTasksCount: number;
}

export interface DeveloperProfile {
  name: string;
  registrationNumber: string;
  role: string;
  avatarColor: string;
  skills: string[];
}

export interface ModuleGuide {
  id: string;
  title: string;
  duration: string;
  objective: string;
  steps: {
    title: string;
    description: string;
    assignee: 'Aketch' | 'Esether' | 'Both';
    codeSnippet?: {
      language: string;
      code: string;
      file: string;
    };
    checklist: string[];
  }[];
}

export interface GitGuide {
  id: string;
  title: string;
  description: string;
  scenario: string;
  steps: {
    command: string;
    explanation: string;
    outcome: string;
  }[];
}
