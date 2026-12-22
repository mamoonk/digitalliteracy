export type View = 'onboarding' | 'dashboard' | 'lesson' | 'certificate' | 'glossary' | 'assessment';

export type TextSize = 'normal' | 'large' | 'xlarge';

export interface UserSettings {
  name: string;
  goal: 'job' | 'everyday' | 'confidence' | 'school' | '';
  textSize: TextSize;
  highContrast: boolean;
  reducedMotion: boolean;
  onboardingComplete: boolean;
}

export type LessonStatus = 'not_started' | 'in_progress' | 'completed' | 'mastered';
export type CompetencyLevel = 'not_started' | 'introduced' | 'guided' | 'independent';

export interface LessonProgress {
  status: LessonStatus;
  currentStep: number;
  attempts: number;
  hintsUsed: number;
  completedAt?: string;
  assessmentPassed?: boolean;
}

export interface CompetencyProgress {
  id: string;
  name: string;
  level: CompetencyLevel;
}

export interface ProgressState {
  lessons: Record<string, LessonProgress>;
  competencies: Record<string, CompetencyProgress>;
  lastLessonId?: string;
}

export interface AppState {
  settings: UserSettings;
  progress: ProgressState;
}

export type StepType = 'explain' | 'demo' | 'practice' | 'quiz' | 'transfer';

export interface ExplainStep {
  type: 'explain';
  id: string;
  title: string;
  body: string;
  bullets?: string[];
  tip?: string;
  visual?: 'computer-parts' | 'mouse' | 'window' | 'files' | 'browser' | 'save' | 'email' | 'spreadsheet' | 'document' | 'safety' | 'calendar';
}

export interface DemoStep {
  type: 'demo';
  id: string;
  title: string;
  body: string;
  visual: 'mouse-click' | 'window-controls' | 'save-file' | 'create-folder' | 'browser-download' | 'email-compose' | 'doc-format' | 'spreadsheet-sum' | 'calendar-event';
}

export interface PracticeStep {
  type: 'practice';
  id: string;
  title: string;
  instruction: string;
  exerciseId: ExerciseId;
  mode: 'guided' | 'independent';
  successMessage: string;
}

export interface QuizStep {
  type: 'quiz';
  id: string;
  title: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface TransferStep {
  type: 'transfer';
  id: string;
  title: string;
  body: string;
  checklist: string[];
}

export type LessonStep = ExplainStep | DemoStep | PracticeStep | QuizStep | TransferStep;

export interface Lesson {
  id: string;
  moduleId: string;
  moduleTitle: string;
  title: string;
  minutes: number;
  objective: string;
  competencyId: string;
  competencyName: string;
  steps: LessonStep[];
}

export type ExerciseId =
  | 'open-file-explorer'
  | 'create-folder'
  | 'save-document'
  | 'move-file'
  | 'browser-download'
  | 'window-controls'
  | 'email-compose'
  | 'email-attach'
  | 'doc-format'
  | 'spreadsheet-sum'
  | 'calendar-event';

export interface SimFile {
  id: string;
  name: string;
  type: 'file' | 'folder';
  location: string; // parent folder id: 'desktop' | 'documents' | 'downloads' | folderId
  content?: string;
}

export interface SimWindow {
  id: string;
  app: 'files' | 'notes' | 'browser';
  title: string;
  minimized: boolean;
  maximized: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
}

export interface SimState {
  windows: SimWindow[];
  activeWindowId: string | null;
  nextZ: number;
  files: SimFile[];
  currentFolder: string; // folder location id
  notesText: string;
  notesFileName: string;
  notesSavedAs: string | null; // file id
  browserUrl: string;
  browserPage: 'home' | 'search' | 'library';
  browserQuery: string;
  downloadedFileId: string | null;
  selectedFileId: string | null;
  clipboardFileId: string | null;
  statusMessage: string;
}
