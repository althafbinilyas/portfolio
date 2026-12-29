import { FileText, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function CvModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div className="glass-card modal-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <FileText size={20} color="var(--accent-cyan)" />
            <h3 id="cv-modal-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
              CV Placeholder
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{ color: 'var(--text-secondary)', padding: '0.25rem' }}
          >
            <X size={20} />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '1rem' }}>
          Your CV file is currently using a placeholder until you upload your actual PDF resume.
        </p>

        <div
          style={{
            padding: '0.85rem',
            borderRadius: '10px',
            background: 'rgba(5, 8, 20, 0.7)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.85rem',
            color: '#cbd5e1',
            marginBottom: '1.25rem',
          }}
        >
          To enable direct PDF download:
          <ol style={{ marginTop: '0.45rem', paddingLeft: '1.15rem', listStyle: 'decimal' }}>
            <li>
              Place your PDF inside the <code>public/</code> folder as{' '}
              <code>{personalInfo.cvFileName}</code>.
            </li>
            <li>
              Update the Download CV button to link to <code>/{personalInfo.cvFileName}</code>.
            </li>
          </ol>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <a href={`mailto:${personalInfo.email}?subject=Request%20for%20CV`} className="btn btn-secondary btn-sm">
            Request via Email
          </a>
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
