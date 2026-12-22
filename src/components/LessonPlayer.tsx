import { useMemo, useState } from 'react';
import type { Lesson, LessonProgress, LessonStep } from '../types';
import { DesktopSim } from './DesktopSim';

interface Props {
  lesson: Lesson;
  progress: LessonProgress;
  onExit: () => void;
  onStepChange: (step: number) => void;
  onComplete: (mastered: boolean) => void;
}

export function LessonPlayer({ lesson, progress, onExit, onStepChange, onComplete }: Props) {
  const initialStep = Math.min(progress.currentStep || 0, lesson.steps.length - 1);
  const [stepIndex, setStepIndex] = useState(initialStep);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizChecked, setQuizChecked] = useState<Record<string, boolean>>({});
  const [practiceDone, setPracticeDone] = useState<Record<string, boolean>>({});
  const [showHelp, setShowHelp] = useState(false);

  const step = lesson.steps[stepIndex];
  const total = lesson.steps.length;
  const isLast = stepIndex === total - 1;

  function goTo(index: number) {
    const next = Math.max(0, Math.min(total - 1, index));
    setStepIndex(next);
    onStepChange(next);
    setShowHelp(false);
  }

  function canProceed(s: LessonStep): boolean {
    if (s.type === 'quiz') return !!quizChecked[s.id] && quizAnswers[s.id] === s.answerIndex;
    if (s.type === 'practice') return !!practiceDone[s.id];
    return true;
  }

  const stepDone = canProceed(step);

  function handleNext() {
    if (!isLast) {
      goTo(stepIndex + 1);
      return;
    }
    // determine mastery: all practices done and all quizzes answered correctly
    const allPracticeDone = lesson.steps.filter((s) => s.type === 'practice').every((s) => practiceDone[s.id]);
    const allQuizzesCorrect = lesson.steps
      .filter((s) => s.type === 'quiz')
      .every((s) => s.type === 'quiz' && quizAnswers[s.id] === s.answerIndex);
    const independentDone = lesson.steps
      .filter((s) => s.type === 'practice' && s.mode === 'independent')
      .every((s) => practiceDone[s.id]);
    const mastered = allPracticeDone && allQuizzesCorrect && (independentDone || !lesson.steps.some((s) => s.type === 'practice' && s.mode === 'independent'));
    onComplete(mastered);
  }

  function selectQuizAnswer(stepId: string, answerIndex: number) {
    setQuizAnswers((prev) => ({ ...prev, [stepId]: answerIndex }));
  }
  function checkQuiz(stepId: string) {
    setQuizChecked((prev) => ({ ...prev, [stepId]: true }));
  }

  const helpText = useMemo(() => getHelpText(step), [step]);

  return (
    <div className="lesson-player">
      <div className="lesson-top">
        <div>
          <button className="link-btn" onClick={onExit}>← Back to dashboard</button>
          <p className="eyebrow">{lesson.moduleTitle}</p>
          <h1 className="lesson-heading">{lesson.title}</h1>
          <p className="muted">{lesson.objective}</p>
        </div>
        <div className="lesson-progress-box">
          <div className="progress-bar" role="progressbar" aria-valuenow={stepIndex + 1} aria-valuemin={1} aria-valuemax={total} aria-label="Lesson progress">
            <div className="progress-bar-fill" style={{ width: `${((stepIndex + 1) / total) * 100}%` }} />
          </div>
          <span className="progress-text">Step {stepIndex + 1} of {total}</span>
        </div>
      </div>

      <div className="lesson-layout">
        <div className="lesson-main card">
          <div className="step-header">
            <span className="step-type-badge">{stepTypeLabel(step.type)}</span>
            <h2>{step.title}</h2>
          </div>

          {step.type === 'explain' && (
            <div className="step-content">
              <p>{step.body}</p>
              {step.bullets && (
                <ul className="plain-list">
                  {step.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
              {step.visual && <VisualAid visual={step.visual} />}
              {step.tip && <div className="tip-box" role="note"><strong>Tip:</strong> {step.tip}</div>}
            </div>
          )}

          {step.type === 'demo' && (
            <div className="step-content">
              <p>{step.body}</p>
              <DemoVisual demo={step.visual} />
              <div className="tip-box" role="note"><strong>Remember:</strong> You can watch, then try it yourself in the next step. Mistakes are okay.</div>
            </div>
          )}

          {step.type === 'quiz' && (
            <div className="step-content">
              <p className="quiz-question">{step.question}</p>
              <div className="quiz-options" role="radiogroup" aria-label={step.question}>
                {step.options.map((opt, i) => {
                  const selected = quizAnswers[step.id] === i;
                  const checked = !!quizChecked[step.id];
                  const correct = i === step.answerIndex;
                  let cls = 'quiz-option';
                  if (selected) cls += ' selected';
                  if (checked && selected && correct) cls += ' correct';
                  if (checked && selected && !correct) cls += ' incorrect';
                  if (checked && correct) cls += ' reveal-correct';
                  return (
                    <label key={i} className={cls}>
                      <input
                        type="radio"
                        name={`quiz-${step.id}`}
                        checked={selected}
                        onChange={() => { selectQuizAnswer(step.id, i); setQuizChecked((p) => ({ ...p, [step.id]: false })); }}
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
              <div className="quiz-actions">
                <button className="btn btn-primary" onClick={() => checkQuiz(step.id)} disabled={quizAnswers[step.id] === undefined}>
                  Check answer
                </button>
              </div>
              {quizChecked[step.id] && (
                <div className={`feedback ${quizAnswers[step.id] === step.answerIndex ? 'feedback-good' : 'feedback-retry'}`} role="status" aria-live="polite">
                  {quizAnswers[step.id] === step.answerIndex ? (
                    <p><strong>Correct.</strong> {step.explanation}</p>
                  ) : (
                    <p><strong>Not quite.</strong> {step.explanation} Try selecting the best answer.</p>
                  )}
                </div>
              )}
            </div>
          )}

          {step.type === 'practice' && (
            <div className="step-content">
              <div className="instruction-box">
                <strong>{step.mode === 'guided' ? 'Guided practice:' : 'Independent practice:'}</strong> {step.instruction}
              </div>
              <DesktopSim
                exerciseId={step.exerciseId}
                mode={step.mode}
                onComplete={() => setPracticeDone((prev) => ({ ...prev, [step.id]: true }))}
              />
              {practiceDone[step.id] && (
                <div className="feedback feedback-good" role="status" aria-live="polite">
                  <p><strong>Done!</strong> {step.successMessage}</p>
                </div>
              )}
            </div>
          )}

          {step.type === 'transfer' && (
            <div className="step-content">
              <p>{step.body}</p>
              <h3>Real-world checklist</h3>
              <ul className="checklist">
                {step.checklist.map((item, i) => (
                  <li key={i}>
                    <label className="check-item">
                      <input type="checkbox" />
                      <span>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <p className="muted small">This checklist is for your own practice. You don’t need to connect any real account here.</p>
            </div>
          )}

          <div className="step-nav">
            <button className="btn btn-secondary" onClick={() => goTo(stepIndex - 1)} disabled={stepIndex === 0}>Back</button>
            <div className="step-nav-right">
              <button className="btn btn-secondary" onClick={() => { setShowHelp((v) => !v); }}> {showHelp ? 'Hide help' : 'Help'} </button>
              {step.type === 'practice' && !practiceDone[step.id] && (
                <span className="muted small">Complete the practice to continue.</span>
              )}
              {step.type === 'quiz' && !stepDone && (
                <span className="muted small">Choose the correct answer to continue.</span>
              )}
              <button className="btn btn-primary" onClick={handleNext} disabled={!stepDone}>
                {isLast ? 'Finish lesson' : 'Next'}
              </button>
            </div>
          </div>

          {showHelp && (
            <div className="help-panel" role="note" aria-label="Help">
              <strong>TechGuide help</strong>
              <p>{helpText}</p>
              <p style={{ marginTop: '0.5rem' }}><strong>Quick tip:</strong> {getTechGuideTip(step)}</p>
              <p className="muted small" style={{ marginTop: '0.5rem' }}>TechGuide gives safe, lesson-based guidance here. No real passwords or personal accounts are needed.</p>
            </div>
          )}
        </div>

        <aside className="lesson-aside card" aria-label="Lesson steps">
          <h3>Steps in this lesson</h3>
          <ol className="step-list">
            {lesson.steps.map((s, i) => {
              const done = i < stepIndex || (i === stepIndex && canProceed(s));
              return (
                <li key={s.id}>
                  <button
                    className={`step-list-btn ${i === stepIndex ? 'current' : ''} ${done ? 'done' : ''}`}
                    onClick={() => goTo(i)}
                    aria-current={i === stepIndex ? 'step' : undefined}
                  >
                    <span className="step-list-num">{done && i !== stepIndex ? '✓' : i + 1}</span>
                    <span className="step-list-title">{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </div>
  );
}

function stepTypeLabel(type: LessonStep['type']) {
  switch (type) {
    case 'explain': return 'Learn';
    case 'demo': return 'See it';
    case 'practice': return 'Practice';
    case 'quiz': return 'Check';
    case 'transfer': return 'Real life';
  }
}

function getHelpText(step: LessonStep): string {
  switch (step.type) {
    case 'explain':
      return 'Read this at your own pace. If a word is confusing, that is okay — the next steps will show you what it means. You can press Next when you are ready.';
    case 'demo':
      return 'This step shows you what to expect. Look at the example, then press Next to try it yourself.';
    case 'quiz':
      return 'Pick the answer that makes the most sense. If you get it wrong, you will see an explanation and can try again. There is no penalty.';
    case 'practice':
      return 'Follow the instruction above the practice area. If you get stuck, look for the highlighted hint. You can also press "Reset practice" to start the exercise over. Mistakes are safe here.';
    case 'transfer':
      return 'This checklist helps you do the same skill on a real computer. You do not have to do it now, and you do not need to enter any real passwords here.';
  }
}

function getTechGuideTip(step: LessonStep): string {
  if (step.type === 'practice') {
    const map: Record<string, string> = {
      'open-file-explorer': 'Look for "File Explorer" on the desktop and click it. If nothing happens, try clicking once more.',
      'window-controls': 'Use the three buttons at the top-right of the window: — minimizes, □ makes it bigger, X closes it.',
      'create-folder': 'Open File Explorer, click Documents, type the folder name, then click "New folder".',
      'save-document': 'In Notes, click Save, choose Documents, type the file name, then click Save.',
      'browser-download': 'After downloading, open File Explorer and click Downloads to find the file.',
      'move-file': 'Select the file first, then use the move action. If you get stuck, reset and try again.',
      'email-compose': 'A good email has: who it is to, a clear subject, a polite message, and an attachment if needed.',
      'doc-format': 'Type first, then format. If you make a mistake, use Undo.',
      'spreadsheet-sum': 'Click the cell where the total should go, type =SUM(A1:A3), then press Enter.',
      'calendar-event': 'Make sure the date, time, and title are correct before saving.',
    };
    return map[step.exerciseId] || 'Take it one step at a time. Use Reset practice if you want a fresh start.';
  }
  if (step.type === 'quiz') return 'Read each option carefully. If your first choice is wrong, read the explanation and try again.';
  if (step.type === 'transfer') return 'Real apps may look a little different, but the same idea applies: look for the same words like Save, File, Download, or Send.';
  return 'You can go back, repeat this step, or ask for help any time. Learning takes practice.';
}

function VisualAid({ visual }: { visual: string }) {
  const items: Record<string, { icon: string; label: string; desc: string }[]> = {
    'computer-parts': [
      { icon: '🖥️', label: 'Screen', desc: 'Shows what you are doing.' },
      { icon: '⌨️', label: 'Keyboard', desc: 'Used to type.' },
      { icon: '🖱️', label: 'Mouse', desc: 'Moves the pointer.' },
      { icon: '👆', label: 'Pointer', desc: 'The arrow on the screen.' },
    ],
    window: [
      { icon: '—', label: 'Minimize', desc: 'Hides the window temporarily.' },
      { icon: '□', label: 'Maximize', desc: 'Makes the window bigger.' },
      { icon: '×', label: 'Close', desc: 'Closes the window.' },
    ],
    files: [
      { icon: '📄', label: 'File', desc: 'A single document, photo, or item.' },
      { icon: '📁', label: 'Folder', desc: 'A place to keep files together.' },
      { icon: '⬇️', label: 'Downloads', desc: 'Where downloaded files usually go.' },
    ],
    browser: [
      { icon: '🔤', label: 'Address bar', desc: 'Where you type a website address or search.' },
      { icon: '🗂️', label: 'Tabs', desc: 'Let you keep more than one page open.' },
      { icon: '⬇️', label: 'Download', desc: 'Saves a copy of a file to your computer.' },
    ],
    save: [
      { icon: '📁', label: 'Where', desc: 'Choose a folder (like Documents).' },
      { icon: '✏️', label: 'Name', desc: 'Give the file a clear name.' },
      { icon: '💾', label: 'Save', desc: 'Confirm to keep your work.' },
    ],
    mouse: [
      { icon: '🖱️', label: 'Move', desc: 'Move the mouse to move the pointer.' },
      { icon: '👆', label: 'Click', desc: 'Press once to choose something.' },
    ],
    email: [
      { icon: '👤', label: 'To', desc: 'Who you are writing to.' },
      { icon: '📝', label: 'Subject', desc: 'A short summary of your message.' },
      { icon: '📎', label: 'Attach', desc: 'Add a file to your message.' },
    ],
    spreadsheet: [
      { icon: '▦', label: 'Cell', desc: 'One box (like A1) for data.' },
      { icon: '↕', label: 'Rows/Columns', desc: 'Rows go across, columns go down.' },
      { icon: '∑', label: 'Formula', desc: 'Calculates values, like =SUM(A1:A3).' },
    ],
    document: [
      { icon: '✍️', label: 'Type', desc: 'Write your text.' },
      { icon: 'B', label: 'Format', desc: 'Make text bold, bigger, or clearer.' },
      { icon: '💾', label: 'Save', desc: 'Keep your work with a clear name.' },
    ],
    safety: [
      { icon: '🔑', label: 'Strong password', desc: 'Long and unique for each account.' },
      { icon: '⚠️', label: 'Be careful', desc: 'Don’t click unexpected links/attachments.' },
      { icon: '✅', label: 'Check first', desc: 'Go to the real website yourself.' },
    ],
    calendar: [
      { icon: '📅', label: 'Event', desc: 'A title, date, and time.' },
      { icon: '🔔', label: 'Reminder', desc: 'Helps you be on time.' },
      { icon: '🎥', label: 'Meeting', desc: 'Mute/camera controls for video calls.' },
    ],
  };
  const list = items[visual] || items['computer-parts'];
  return (
    <div className="visual-aid" aria-label="Visual explanation">
      {list.map((item) => (
        <div key={item.label} className="visual-aid-item">
          <span className="visual-aid-icon" aria-hidden="true">{item.icon}</span>
          <strong>{item.label}</strong>
          <span>{item.desc}</span>
        </div>
      ))}
    </div>
  );
}

function DemoVisual({ demo }: { demo: string }) {
  const demos: Record<string, string[]> = {
    'window-controls': ['1. Find the window title bar at the top.', '2. Click — to minimize (hide) it.', '3. Click the app name on the taskbar to bring it back.', '4. Click X to close it.'],
    'create-folder': ['1. Open File Explorer.', '2. Click Documents.', '3. Click "New folder".', '4. Type "Job Search" and press Enter.'],
    'save-file': ['1. Open Notes and type your text.', '2. Click "Save".', '3. Choose Documents.', '4. Type "My Resume" and click Save.'],
    'browser-download': ['1. Open Browser.', '2. Go to Practice Library.', '3. Click "Download" on Practice Form.', '4. Open File Explorer > Downloads to see it.'],
    'mouse-click': ['1. Move the pointer over the item.', '2. Press the left mouse button once.', '3. The item opens or is selected.'],
    'email-compose': ['1. Open email.', '2. Type who it is to and a clear subject.', '3. Write a short polite message.', '4. Attach a file if needed and review before sending.'],
    'doc-format': ['1. Type your text.', '2. Select the title.', '3. Use Bold or larger text.', '4. Save with a clear name.'],
    'spreadsheet-sum': ['1. Type numbers in cells.', '2. Click the total cell.', '3. Type =SUM(A1:A3).', '4. Press Enter to see the total.'],
    'calendar-event': ['1. Open calendar.', '2. Choose date and time.', '3. Add a title and reminder.', '4. Save the event.'],
  };
  const steps = demos[demo] || ['Follow the instructions on screen.'];
  return (
    <div className="demo-visual" aria-label="Demonstration steps">
      <div className="demo-screen">
        <div className="demo-screen-bar"><span /><span /><span /></div>
        <ol className="demo-steps">
          {steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </div>
    </div>
  );
}
