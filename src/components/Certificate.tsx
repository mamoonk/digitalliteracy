interface Props {
  name: string;
  completed: number;
  total: number;
  onBack: () => void;
}

export function Certificate({ name, completed, total, onBack }: Props) {
  const eligible = completed === total;
  const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const displayName = name.trim() || 'Digital Foundations Learner';

  return (
    <div>
      <div className="card no-print" style={{ marginBottom: '1rem' }}>
        <button className="link-btn" onClick={onBack}>← Back to dashboard</button>
        <p className="eyebrow">Certificate</p>
        <h1>Your certificate</h1>
        {eligible ? (
          <p className="lead">You completed all lessons. You can print or save this certificate.</p>
        ) : (
          <p className="lead">You’ve completed {completed} of {total} lessons. Finish all lessons to mark the certificate as complete. You can still preview it.</p>
        )}
        <div className="actions">
          <button className="btn btn-primary" onClick={() => window.print()}>Print / Save as PDF</button>
          <button className="btn btn-secondary" onClick={onBack}>Back</button>
        </div>
      </div>

      <div className="certificate" aria-label="Certificate of completion">
        <div className="certificate-inner">
          <p className="certificate-eyebrow">Certificate of Completion</p>
          <h2 className="certificate-title">Digital Foundations</h2>
          <p className="certificate-sub">This certifies that</p>
          <p className="certificate-name">{displayName}</p>
          <p className="certificate-sub">has {eligible ? 'successfully completed' : 'participated in'} the Digital Foundations beginner digital skills track, demonstrating practical skills in:</p>
          <ul className="certificate-skills">
            <li>Computer basics and window navigation</li>
            <li>Files, folders, and saving documents</li>
            <li>Internet browsing and safe downloads</li>
            <li>Digital safety and account awareness</li>
            <li>Documents, spreadsheets, presentations, email, and calendar basics</li>
            <li>Integrated real-world digital workflow</li>
          </ul>
          <div className="certificate-footer">
            <div><span className="cert-label">Date</span><span className="cert-value">{date}</span></div>
            <div><span className="cert-label">Status</span><span className="cert-value">{eligible ? 'Completed' : `${completed}/${total} lessons completed`}</span></div>
            <div><span className="cert-label">Issued by</span><span className="cert-value">Digital Foundations</span></div>
          </div>
          <p className="certificate-note">This certificate confirms completion of Digital Foundations training. It is not an official Microsoft, Google, or externally accredited certification.</p>
        </div>
      </div>
    </div>
  );
}
