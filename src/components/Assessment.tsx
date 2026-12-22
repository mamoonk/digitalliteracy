import { useState } from 'react';

interface Props {
  onBack: () => void;
  onOpenLesson: (id: string) => void;
}

const QUESTIONS = [
  { q: 'Which action moves the pointer on the screen?', options: ['Move the mouse or trackpad', 'Press the power plug', 'Turn up the volume', 'Close the monitor'], a: 0, level: 0 },
  { q: 'What does the X button on a window usually do?', options: ['Closes the window', 'Prints the document', 'Turns off the internet', 'Saves a password'], a: 0, level: 1 },
  { q: 'Where do downloaded files usually go?', options: ['Downloads folder', 'Recycle Bin only', 'Email inbox', 'The screen wallpaper'], a: 0, level: 2 },
  { q: 'Which is a safer response to an unexpected "click here now" message?', options: ['Do not click; check the real website or ask for help', 'Click immediately', 'Reply with your password', 'Forward it to strangers'], a: 0, level: 3 },
  { q: 'What should you do before closing an important document?', options: ['Save it with a clear name', 'Delete it', 'Rename it to random letters', 'Unplug the computer'], a: 0, level: 4 },
];

export function Assessment({ onBack, onOpenLesson }: Props) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);

  const score = QUESTIONS.reduce((acc, q, i) => acc + (answers[i] === q.a ? 1 : 0), 0);

  function recommendation() {
    if (score <= 1) return { text: 'Start from the beginning. You will build confidence quickly.', lessonId: 'l1-computer-basics', lessonName: 'Parts of a computer' };
    if (score <= 3) return { text: 'You know some basics. Starting with files and folders is a good next step.', lessonId: 'l4-files-folders', lessonName: 'Files, folders, and saving' };
    return { text: 'You have strong basics. Try the real-world project or review any module you want.', lessonId: 'l14-final-project', lessonName: 'Final project' };
  }

  const rec = recommendation();

  return (
    <div className="card">
      <button className="link-btn" onClick={onBack}>← Back to dashboard</button>
      <p className="eyebrow">Skills check</p>
      <h1>Find a good place to start</h1>
      <p className="lead">This is a short, no-pressure check. It helps recommend a lesson. You can skip it.</p>

      <div className="assessment-list">
        {QUESTIONS.map((q, i) => (
          <fieldset key={i} className="assessment-q">
            <legend className="field-label">{i + 1}. {q.q}</legend>
            <div className="quiz-options">
              {q.options.map((opt, oi) => (
                <label key={oi} className={`quiz-option ${answers[i] === oi ? 'selected' : ''}`}>
                  <input type="radio" name={`a-${i}`} checked={answers[i] === oi} onChange={() => { setAnswers((p) => ({ ...p, [i]: oi })); setShowResult(false); }} />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="actions">
        <button className="btn btn-primary" onClick={() => setShowResult(true)} disabled={Object.keys(answers).length < QUESTIONS.length}>See recommendation</button>
        <button className="btn btn-secondary" onClick={onBack}>Skip</button>
      </div>

      {showResult && (
        <div className="feedback feedback-good" role="status" style={{ marginTop: '1rem' }}>
          <p><strong>Recommendation:</strong> {rec.text}</p>
          <p className="muted">You got {score} out of {QUESTIONS.length} correct. This is just a guide — you can start anywhere.</p>
          <button className="btn btn-primary" style={{ marginTop: '0.75rem' }} onClick={() => onOpenLesson(rec.lessonId)}>Go to "{rec.lessonName}"</button>
        </div>
      )}
    </div>
  );
}
