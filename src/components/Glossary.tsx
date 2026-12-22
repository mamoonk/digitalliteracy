import { useMemo, useState } from 'react';

const TERMS: { term: string; meaning: string }[] = [
  { term: 'Browser', meaning: 'An app used to visit websites (for example Chrome, Edge, Safari, Firefox).' },
  { term: 'Click', meaning: 'Press the left mouse button once to select or open something.' },
  { term: 'Cursor', meaning: 'A blinking line that shows where typed text will appear.' },
  { term: 'Desktop', meaning: 'The main screen area you see after turning on a computer.' },
  { term: 'Download', meaning: 'Copy a file from the internet to your computer.' },
  { term: 'Email', meaning: 'A message sent over the internet to an email address.' },
  { term: 'File', meaning: 'A single item saved on a computer, like a document or photo.' },
  { term: 'Folder', meaning: 'A place used to organize files.' },
  { term: 'Link', meaning: 'Text or a button you click to go to another place or page.' },
  { term: 'Password', meaning: 'A secret word/phrase used to sign in to an account.' },
  { term: 'Pointer', meaning: 'The arrow on the screen that moves when you move the mouse or trackpad.' },
  { term: 'Right-click', meaning: 'Press the right mouse button to open extra options.' },
  { term: 'Save', meaning: 'Store your work so you can open it later.' },
  { term: 'Scroll', meaning: 'Move up or down on a page.' },
  { term: 'Tab', meaning: 'A second page open inside the same browser window.' },
  { term: 'Taskbar', meaning: 'The bar (usually at the bottom) that shows open apps and the Start/menu area.' },
  { term: 'Upload', meaning: 'Send a file from your computer to a website or service.' },
  { term: 'Window', meaning: 'A box on the screen that shows an app or folder.' },
  { term: 'Wi‑Fi', meaning: 'A wireless connection to the internet.' },
  { term: 'Undo', meaning: 'Reverse your last action (often Ctrl+Z or Cmd+Z).' },
];

export function Glossary({ onBack }: { onBack: () => void }) {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return TERMS;
    return TERMS.filter((t) => (t.term + ' ' + t.meaning).toLowerCase().includes(s));
  }, [q]);

  return (
    <div className="card">
      <button className="link-btn" onClick={onBack}>← Back to dashboard</button>
      <p className="eyebrow">Help</p>
      <h1>Plain-language glossary</h1>
      <p className="lead">Simple meanings for common computer words.</p>
      <label className="field" style={{ maxWidth: 420 }}>
        <span className="field-label">Search terms</span>
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a word..." />
      </label>
      <div className="glossary-list">
        {filtered.map((t) => (
          <div key={t.term} className="glossary-item">
            <h3>{t.term}</h3>
            <p>{t.meaning}</p>
          </div>
        ))}
        {filtered.length === 0 && <p className="muted">No term matches "{q}".</p>}
      </div>
    </div>
  );
}
