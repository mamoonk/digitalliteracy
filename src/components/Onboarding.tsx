import { useState } from 'react';
import type { UserSettings } from '../types';

interface Props {
  settings: UserSettings;
  onChangeSettings: (s: UserSettings) => void;
  onComplete: (s: UserSettings) => void;
}

const goals = [
  { id: 'everyday', label: 'Everyday tasks', desc: 'Use a computer for personal things like email, files, and the internet.' },
  { id: 'job', label: 'Work or job search', desc: 'Build skills for a job, office work, or applying online.' },
  { id: 'confidence', label: 'Build confidence', desc: 'I feel unsure around computers and want to learn at my own pace.' },
  { id: 'school', label: 'School or learning', desc: 'Use a computer for classes, homework, or training.' },
] as const;

export function Onboarding({ settings, onChangeSettings, onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [local, setLocal] = useState<UserSettings>(settings);

  function update(patch: Partial<UserSettings>) {
    const next = { ...local, ...patch };
    setLocal(next);
    onChangeSettings(next);
  }

  function finish() {
    onComplete({ ...local, onboardingComplete: true });
  }

  return (
    <div className="onboarding">
      <div className="card onboarding-card">
        <div className="step-dots" aria-label={`Step ${step + 1} of 4`}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`step-dot ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`} />
          ))}
        </div>

        {step === 0 && (
          <div className="onboard-step">
            <p className="eyebrow">Welcome</p>
            <h1>Learn computers, one step at a time.</h1>
            <p className="lead">
              Digital Foundations is a safe place to practice. You don’t need to know anything about computers to start.
              You can go slowly, make mistakes, and try again.
            </p>
            <div className="info-list">
              <div className="info-item"><span className="info-icon" aria-hidden="true">🖱️</span><span>We’ll show you what to do, then let you practice.</span></div>
              <div className="info-item"><span className="info-icon" aria-hidden="true">🔁</span><span>You can repeat any lesson as many times as you want.</span></div>
              <div className="info-item"><span className="info-icon" aria-hidden="true">🛡️</span><span>This is practice — nothing here can break a real computer.</span></div>
            </div>
            <div className="actions">
              <button className="btn btn-primary" onClick={() => setStep(1)}>Get started</button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="onboard-step">
            <p className="eyebrow">Your goal</p>
            <h2>What would you like to learn for?</h2>
            <p>This helps us recommend where to start. You can change it later.</p>
            <div className="option-grid">
              {goals.map((g) => (
                <button
                  key={g.id}
                  className={`option-card ${local.goal === g.id ? 'selected' : ''}`}
                  onClick={() => update({ goal: g.id })}
                  aria-pressed={local.goal === g.id}
                >
                  <span className="option-title">{g.label}</span>
                  <span className="option-desc">{g.desc}</span>
                </button>
              ))}
            </div>
            <label className="field">
              <span className="field-label">Your name (optional)</span>
              <input
                className="input"
                type="text"
                value={local.name}
                onChange={(e) => update({ name: e.target.value })}
                placeholder="For example: Alex"
                maxLength={40}
              />
            </label>
            <div className="actions">
              <button className="btn btn-secondary" onClick={() => setStep(0)}>Back</button>
              <button className="btn btn-primary" onClick={() => setStep(2)}>Continue</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="onboard-step">
            <p className="eyebrow">Make it comfortable</p>
            <h2>Adjust how things look</h2>
            <p>You can change these settings at any time.</p>

            <fieldset className="field">
              <legend className="field-label">Text size</legend>
              <div className="segmented" role="radiogroup" aria-label="Text size">
                {([
                  ['normal', 'Normal'],
                  ['large', 'Large'],
                  ['xlarge', 'Extra large'],
                ] as const).map(([value, label]) => (
                  <label key={value} className={`segmented-option ${local.textSize === value ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="textSize"
                      value={value}
                      checked={local.textSize === value}
                      onChange={() => update({ textSize: value })}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="toggle-row">
              <input
                type="checkbox"
                checked={local.highContrast}
                onChange={(e) => update({ highContrast: e.target.checked })}
              />
              <span>
                <strong>High contrast</strong>
                <span className="toggle-desc">Make text and buttons easier to see.</span>
              </span>
            </label>

            <label className="toggle-row">
              <input
                type="checkbox"
                checked={local.reducedMotion}
                onChange={(e) => update({ reducedMotion: e.target.checked })}
              />
              <span>
                <strong>Reduce motion</strong>
                <span className="toggle-desc">Use fewer animations.</span>
              </span>
            </label>

            <div className="preview-box" aria-label="Preview">
              <p className="preview-label">Preview</p>
              <p className="preview-text">This is how lesson text will look. You can make it comfortable for you.</p>
              <button className="btn btn-primary btn-small" tabIndex={-1} aria-hidden="true">Example button</button>
            </div>

            <div className="actions">
              <button className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
              <button className="btn btn-primary" onClick={() => setStep(3)}>Continue</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="onboard-step">
            <p className="eyebrow">Ready to begin</p>
            <h2>Your learning plan</h2>
            <p className="lead">
              We’ll start with the basics: understanding the computer, using windows, and managing files.
              You can go at your own pace.
            </p>
            <div className="plan-list">
              <div className="plan-item"><span className="plan-num">1</span><div><strong>Computer basics</strong><p>Learn the parts of a computer and how to use windows.</p></div></div>
              <div className="plan-item"><span className="plan-num">2</span><div><strong>Files and folders</strong><p>Save, find, and organize your work.</p></div></div>
              <div className="plan-item"><span className="plan-num">3</span><div><strong>Internet basics</strong><p>Use a browser and download files safely.</p></div></div>
            </div>
            <p className="muted">No account or real password is needed. Your progress is saved on this device.</p>
            <div className="actions">
              <button className="btn btn-secondary" onClick={() => setStep(2)}>Back</button>
              <button className="btn btn-primary" onClick={finish}>Start learning</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
