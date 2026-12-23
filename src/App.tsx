import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { Dashboard } from './components/Dashboard';
import { LessonPlayer } from './components/LessonPlayer';
import { Onboarding } from './components/Onboarding';
import { Glossary } from './components/Glossary';
import { Assessment } from './components/Assessment';
import { Certificate } from './components/Certificate';
import { getLesson, getNextLessonId, lessons } from './data/lessons';
import { getLessonProgress, loadState, resetAllLocalData, saveState } from './lib/storage';
import type { AppState, CompetencyLevel, Lesson, View } from './types';

function applySettingsToDocument(state: AppState) {
  const root = document.documentElement;
  const sizeMap = { normal: '18px', large: '21px', xlarge: '24px' } as const;
  root.style.setProperty('--base-font-size', sizeMap[state.settings.textSize]);
  root.dataset.contrast = state.settings.highContrast ? 'high' : 'normal';
  root.dataset.motion = state.settings.reducedMotion ? 'reduced' : 'normal';
}

function levelRank(level: CompetencyLevel): number {
  return { not_started: 0, introduced: 1, guided: 2, independent: 3 }[level];
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [view, setView] = useState<View>(() => (loadState().settings.onboardingComplete ? 'dashboard' : 'onboarding'));
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    saveState(state);
    applySettingsToDocument(state);
  }, [state]);

  useEffect(() => { applySettingsToDocument(state); }, []);

  const activeLesson: Lesson | undefined = useMemo(() => (activeLessonId ? getLesson(activeLessonId) : undefined), [activeLessonId]);

  function updateState(updater: (prev: AppState) => AppState) { setState((prev) => updater(prev)); }
  function goHome() { setActiveLessonId(null); setView('dashboard'); }

  function openLesson(lessonId: string) {
    updateState((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      return { ...prev, progress: { ...prev.progress, lastLessonId: lessonId, lessons: { ...prev.progress.lessons, [lessonId]: { ...lp, status: lp.status === 'not_started' ? 'in_progress' : lp.status } } } };
    });
    setActiveLessonId(lessonId);
    setView('lesson');
  }

  function completeLesson(lessonId: string, mastered: boolean) {
    updateState((prev) => {
      const lesson = getLesson(lessonId);
      const prevLp = getLessonProgress(prev, lessonId);
      const nextLessons = { ...prev.progress.lessons, [lessonId]: { ...prevLp, status: mastered ? ('mastered' as const) : ('completed' as const), completedAt: new Date().toISOString(), assessmentPassed: mastered || prevLp.assessmentPassed } };
      const nextCompetencies = { ...prev.progress.competencies };
      if (lesson) {
        const current = nextCompetencies[lesson.competencyId] || { id: lesson.competencyId, name: lesson.competencyName, level: 'not_started' as CompetencyLevel };
        const achieved: CompetencyLevel = mastered ? 'independent' : 'guided';
        nextCompetencies[lesson.competencyId] = { ...current, level: levelRank(achieved) > levelRank(current.level) ? achieved : current.level };
      }
      return { ...prev, progress: { ...prev.progress, lessons: nextLessons, competencies: nextCompetencies, lastLessonId: lessonId } };
    });
    const nextId = getNextLessonId(lessonId);
    if (nextId) {
      setNotice(mastered ? 'Lesson mastered! Next lesson is ready.' : 'Lesson completed! Next lesson is ready.');
      updateState((prev) => {
        const lp = getLessonProgress(prev, nextId);
        if (lp.status !== 'not_started') return prev;
        return { ...prev, progress: { ...prev.progress, lastLessonId: nextId, lessons: { ...prev.progress.lessons, [nextId]: { ...lp, status: 'in_progress' } } } };
      });
      setActiveLessonId(nextId);
      setView('lesson');
    } else {
      setNotice(mastered ? 'You mastered the final lesson. Great work!' : 'You completed the final lesson!');
      setActiveLessonId(null);
      setView('dashboard');
    }
    window.setTimeout(() => setNotice(null), 3500);
  }

  function resetEverything() {
    if (!window.confirm('Reset EVERYTHING? This clears all lesson progress, settings, onboarding, and saved local reports on this device. This cannot be undone.')) return;
    const fresh = resetAllLocalData();
    setState(fresh);
    setActiveLessonId(null);
    setNotice(null);
    setView('onboarding');
  }

  const nextLessonId = useMemo(() => {
    const inProgress = lessons.find((l) => getLessonProgress(state, l.id).status === 'in_progress');
    if (inProgress) return inProgress.id;
    const firstNotDone = lessons.find((l) => { const s = getLessonProgress(state, l.id).status; return s === 'not_started'; });
    return firstNotDone?.id || lessons[0].id;
  }, [state]);

  const completedCount = lessons.filter((l) => { const s = getLessonProgress(state, l.id).status; return s === 'completed' || s === 'mastered'; }).length;

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="topbar">
        <button className="brand" onClick={goHome} aria-label="Go to dashboard">
          <span className="brand-mark" aria-hidden="true">DF</span>
          <span className="brand-name">Digital Foundations</span>
        </button>
        <div className="topbar-right">
          {state.settings.onboardingComplete && <span className="welcome-text">{state.settings.name ? `Hello, ${state.settings.name}` : 'Welcome'}</span>}
          <button className="btn btn-secondary btn-small" onClick={() => setView('assessment')}>Skills check</button>
          <button className="btn btn-secondary btn-small" onClick={() => setView('glossary')}>Glossary</button>
          <button className="btn btn-secondary btn-small" onClick={goHome}>Dashboard</button>
        </div>
      </header>

      {notice && <div className="notice" role="status" aria-live="polite">{notice}</div>}

      <main id="main-content" className="main">
        {view === 'onboarding' && (
          <Onboarding settings={state.settings} onChangeSettings={(settings) => updateState((prev) => ({ ...prev, settings }))} onComplete={(settings) => { updateState((prev) => ({ ...prev, settings: { ...settings, onboardingComplete: true } })); setView('dashboard'); }} />
        )}

        {view === 'dashboard' && (
          <Dashboard state={state} nextLessonId={nextLessonId} onOpenLesson={openLesson} onUpdateSettings={(settings) => updateState((prev) => ({ ...prev, settings }))} onReset={resetEverything} onOpenCertificate={() => setView('certificate')} onOpenGlossary={() => setView('glossary')} onOpenAssessment={() => setView('assessment')} />
        )}

        {view === 'lesson' && activeLesson && (
          <LessonPlayer key={activeLesson.id} lesson={activeLesson} progress={getLessonProgress(state, activeLesson.id)} onExit={goHome} onStepChange={(step) => { updateState((prev) => { const lp = getLessonProgress(prev, activeLesson.id); return { ...prev, progress: { ...prev.progress, lessons: { ...prev.progress.lessons, [activeLesson.id]: { ...lp, currentStep: step } } } }; }); }} onComplete={(mastered) => completeLesson(activeLesson.id, mastered)} />
        )}

        {view === 'glossary' && <Glossary onBack={goHome} />}
        {view === 'assessment' && <Assessment onBack={goHome} onOpenLesson={openLesson} />}
        {view === 'certificate' && <Certificate name={state.settings.name} completed={completedCount} total={lessons.length} onBack={goHome} />}

        {view === 'lesson' && !activeLesson && <div className="card"><p>Lesson not found.</p><button className="btn" onClick={goHome}>Go to dashboard</button></div>}
      </main>

      <footer className="footer">
        <p>Digital Foundations · Practice safely here before trying on a real computer. · <button className="link-btn" onClick={() => setView('glossary')}>Glossary</button> · <button className="link-btn" onClick={resetEverything}>Reset everything</button></p>
      </footer>
    </div>
  );
}
