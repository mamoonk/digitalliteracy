import { useMemo, useState } from 'react';
import { lessons, modules } from '../data/lessons';
import { competencyLabel, getLessonProgress, lessonStatusLabel } from '../lib/storage';
import { buildProgressReport, downloadText, toCsv } from '../lib/report';
import { track } from '../lib/analytics';
import type { AppState, UserSettings } from '../types';

interface Props {
  state: AppState;
  nextLessonId: string;
  onOpenLesson: (id: string) => void;
  onUpdateSettings: (s: UserSettings) => void;
  onReset: () => void;
  onOpenCertificate: () => void;
  onOpenGlossary: () => void;
  onOpenAssessment: () => void;
}

export function Dashboard({ state, nextLessonId, onOpenLesson, onUpdateSettings, onReset, onOpenCertificate, onOpenGlossary, onOpenAssessment }: Props) {
  const [query, setQuery] = useState('');
  const total = lessons.length;
  const completed = lessons.filter((l) => { const s = getLessonProgress(state, l.id).status; return s === 'completed' || s === 'mastered'; }).length;
  const mastered = lessons.filter((l) => getLessonProgress(state, l.id).status === 'mastered').length;
  const percent = Math.round((completed / total) * 100);
  const nextLesson = lessons.find((l) => l.id === nextLessonId) || lessons[0];
  const competencies = Object.values(state.progress.competencies);
  const name = state.settings.name ? `, ${state.settings.name}` : '';
  const allDone = completed === total;

  const filteredLessonIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return new Set(lessons.filter((l) => (l.title + ' ' + l.objective + ' ' + l.moduleTitle).toLowerCase().includes(q)).map((l) => l.id));
  }, [query]);

  return (
    <div className="dashboard">
      <section className="welcome-banner card">
        <div>
          <p className="eyebrow">Your learning space</p>
          <h1>Welcome back{name}</h1>
          <p className="lead">
            {completed === 0 ? 'Ready to start? Your first lesson will walk you through everything step by step.'
              : allDone ? 'You completed the full track. You can review lessons or view your certificate.'
              : 'Keep going at your own pace. Every small step counts.'}
          </p>
          <div className="banner-actions">
            <button className="btn btn-primary" onClick={() => onOpenLesson(nextLessonId)}>{completed === 0 ? 'Start first lesson' : allDone ? 'Review a lesson' : 'Continue learning'}</button>
            <button className="btn btn-secondary" onClick={onOpenAssessment}>Skills check</button>
            <button className="btn btn-secondary" onClick={onOpenGlossary}>Glossary</button>
            {allDone && <button className="btn btn-secondary" onClick={onOpenCertificate}>View certificate</button>}
            <button className="btn btn-danger btn-small" onClick={onReset} title="Clear all progress, settings, and saved local data">Reset everything</button>
            <div className="progress-summary" aria-label={`Progress: ${completed} of ${total} lessons completed`}>
              <div className="progress-bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Course progress">
                <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
              </div>
              <span className="progress-text">{completed} of {total} lessons completed ({percent}%)</span>
            </div>
          </div>
        </div>
        <div className="banner-stats">
          <div className="stat"><span className="stat-num">{completed}</span><span className="stat-label">Completed</span></div>
          <div className="stat"><span className="stat-num">{mastered}</span><span className="stat-label">Mastered</span></div>
          <div className="stat"><span className="stat-num">{competencies.filter((c) => c.level === 'independent').length}</span><span className="stat-label">Skills independent</span></div>
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="card">
          <div className="section-header"><div><p className="eyebrow">Next up</p><h2>{nextLesson.title}</h2></div><span className="pill">{nextLesson.moduleTitle.replace(/^Module \d+: /, '')}</span></div>
          <p>{nextLesson.objective}</p>
          <p className="muted">About {nextLesson.minutes} minutes · Go at your own pace</p>
          <button className="btn btn-primary" onClick={() => onOpenLesson(nextLesson.id)}>{getLessonProgress(state, nextLesson.id).status === 'not_started' ? 'Start lesson' : 'Resume lesson'}</button>
        </section>

        <section className="card">
          <div className="section-header"><div><p className="eyebrow">Your skills</p><h2>Competency progress</h2></div></div>
          <ul className="competency-list">
            {competencies.map((c) => (
              <li key={c.id} className="competency-item"><span className="competency-name">{c.name}</span><span className={`badge badge-${c.level}`}>{competencyLabel(c.level)}</span></li>
            ))}
          </ul>
          <p className="muted small">Mastery means you completed the task independently in practice.</p>
        </section>
      </div>

      <section className="card">
        <div className="section-header">
          <div><p className="eyebrow">Learning path</p><h2>Lessons</h2></div>
          <div className="search-wrap">
            <label className="sr-only" htmlFor="lesson-search">Search lessons</label>
            <input id="lesson-search" className="input" placeholder="Search lessons..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>
        <div className="modules">
          {modules.map((mod) => {
            const visibleIds = mod.lessonIds.filter((id) => !filteredLessonIds || filteredLessonIds.has(id));
            if (visibleIds.length === 0) return null;
            return (
              <div key={mod.id} className="module-block">
                <h3 className="module-title">{mod.title}</h3>
                <ul className="lesson-list">
                  {visibleIds.map((lessonId) => {
                    const lesson = lessons.find((l) => l.id === lessonId)!;
                    const lp = getLessonProgress(state, lessonId);
                    const isNext = lessonId === nextLessonId;
                    return (
                      <li key={lessonId} className={`lesson-item ${isNext ? 'is-next' : ''}`}>
                        <div className="lesson-item-main">
                          <span className={`status-dot status-${lp.status}`} aria-hidden="true" />
                          <div>
                            <span className="lesson-title">{lesson.title}</span>
                            <span className="lesson-meta">{lesson.minutes} min · {lessonStatusLabel(lp.status)}</span>
                          </div>
                        </div>
                        <button className="btn btn-secondary btn-small" onClick={() => onOpenLesson(lessonId)}>
                          {lp.status === 'not_started' ? 'Start' : lp.status === 'completed' || lp.status === 'mastered' ? 'Review' : 'Resume'}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
          {filteredLessonIds && filteredLessonIds.size === 0 && <p className="muted">No lessons match "{query}".</p>}
        </div>
      </section>

      <section className="card">
        <div className="section-header"><div><p className="eyebrow">Settings</p><h2>Make it comfortable</h2></div></div>
        <div className="settings-grid">
          <label className="field"><span className="field-label">Your name (optional)</span><input className="input" value={state.settings.name} onChange={(e) => onUpdateSettings({ ...state.settings, name: e.target.value })} maxLength={40} /></label>
          <fieldset className="field">
            <legend className="field-label">Text size</legend>
            <div className="segmented" role="radiogroup" aria-label="Text size">
              {([['normal', 'Normal'], ['large', 'Large'], ['xlarge', 'Extra large']] as const).map(([value, label]) => (
                <label key={value} className={`segmented-option ${state.settings.textSize === value ? 'selected' : ''}`}>
                  <input type="radio" name="dashTextSize" value={value} checked={state.settings.textSize === value} onChange={() => onUpdateSettings({ ...state.settings, textSize: value })} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="toggle-row"><input type="checkbox" checked={state.settings.highContrast} onChange={(e) => onUpdateSettings({ ...state.settings, highContrast: e.target.checked })} /><span><strong>High contrast</strong><span className="toggle-desc">Make text and buttons easier to see.</span></span></label>
          <label className="toggle-row"><input type="checkbox" checked={state.settings.reducedMotion} onChange={(e) => onUpdateSettings({ ...state.settings, reducedMotion: e.target.checked })} /><span><strong>Reduce motion</strong><span className="toggle-desc">Use fewer animations.</span></span></label>
        </div>
        <div className="danger-zone">
          <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
            <button className="btn btn-secondary" onClick={() => { const r = buildProgressReport(state); downloadText('digital-foundations-progress.json', JSON.stringify(r, null, 2)); track('export_json'); }}>Export progress (JSON)</button>
            <button className="btn btn-secondary" onClick={() => { const r = buildProgressReport(state); downloadText('digital-foundations-progress.csv', toCsv(r), 'text/csv'); track('export_csv'); }}>Export report (CSV)</button>
            <button className="btn btn-danger" onClick={onReset}>Reset everything</button>
          </div>
          <span className="muted small">Exports create a local progress report for you or an instructor/admin. Reset clears all saved progress, settings, and local activity on this device.</span>
        </div>
      </section>
    </div>
  );
}

