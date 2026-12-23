import type { AppState, CompetencyProgress, LessonProgress, UserSettings } from '../types';
import { lessons } from '../data/lessons';

const KEY = 'digital-foundations-v1';

export const defaultSettings: UserSettings = {
  name: '',
  goal: '',
  textSize: 'normal',
  highContrast: false,
  reducedMotion: false,
  onboardingComplete: false,
};

function buildDefaultCompetencies(): Record<string, CompetencyProgress> {
  const map: Record<string, CompetencyProgress> = {};
  for (const lesson of lessons) {
    if (!map[lesson.competencyId]) {
      map[lesson.competencyId] = {
        id: lesson.competencyId,
        name: lesson.competencyName,
        level: 'not_started',
      };
    }
  }
  return map;
}

export function defaultState(): AppState {
  return {
    settings: { ...defaultSettings },
    progress: {
      lessons: {},
      competencies: buildDefaultCompetencies(),
    },
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = defaultState();
    return {
      settings: { ...base.settings, ...(parsed.settings || {}) },
      progress: {
        lessons: { ...(parsed.progress?.lessons || {}) },
        competencies: { ...base.progress.competencies, ...(parsed.progress?.competencies || {}) },
        lastLessonId: parsed.progress?.lastLessonId,
      },
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

/** Remove every app-owned localStorage entry and return a fresh state. */
export function resetAllLocalData(): AppState {
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key === KEY || key.startsWith('digital-foundations-') || key.startsWith('df-'))) {
        keys.push(key);
      }
    }
    for (const key of keys) localStorage.removeItem(key);
  } catch {
    // Storage may be unavailable (private mode); in-memory reset still applies.
  }
  return defaultState();
}

export function getLessonProgress(state: AppState, lessonId: string): LessonProgress {
  return (
    state.progress.lessons[lessonId] || {
      status: 'not_started',
      currentStep: 0,
      attempts: 0,
      hintsUsed: 0,
    }
  );
}

export function lessonStatusLabel(status: LessonProgress['status']): string {
  switch (status) {
    case 'not_started':
      return 'Not started';
    case 'in_progress':
      return 'In progress';
    case 'completed':
      return 'Completed';
    case 'mastered':
      return 'Mastered';
  }
}

export function competencyLabel(level: CompetencyProgress['level']): string {
  switch (level) {
    case 'not_started':
      return 'Not started';
    case 'introduced':
      return 'Introduced';
    case 'guided':
      return 'Guided practice';
    case 'independent':
      return 'Independent';
  }
}

export function setLessonStatus(state: AppState, lessonId: string, status: LessonProgress['status']): AppState {
  const prev = getLessonProgress(state, lessonId);
  return {
    ...state,
    progress: {
      ...state.progress,
      lastLessonId: lessonId,
      lessons: {
        ...state.progress.lessons,
        [lessonId]: { ...prev, status, currentStep: prev.currentStep || 0 },
      },
    },
  };
}

export function updateCompetency(state: AppState, id: string, name: string, level: CompetencyProgress['level']): AppState {
  const rank = { not_started: 0, introduced: 1, guided: 2, independent: 3 } as const;
  const prev = state.progress.competencies[id] || { id, name, level: 'not_started' as const };
  const nextLevel = rank[level] < rank[prev.level] ? prev.level : level;
  return {
    ...state,
    progress: {
      ...state.progress,
      competencies: { ...state.progress.competencies, [id]: { id, name, level: nextLevel } },
    },
  };
}
