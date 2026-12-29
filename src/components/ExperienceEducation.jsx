import { useEffect, useState } from 'react';
import { Briefcase, Calendar, Edit3, GraduationCap, MapPin, Save } from 'lucide-react';
import { educationData, experienceData } from '../data/portfolioData';

const STORAGE_KEY = 'althaf_internship_notes';

export default function ExperienceEducation() {
  const [isEditing, setIsEditing] = useState(false);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setNotes(saved);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, notes);
    setIsEditing(false);
  };

  return (
    <section id="experience" className="section">
      <div className="container reveal">
        <div className="timeline-grid">
          {/* Experience Column */}
          <div>
            <div className="section-header" style={{ marginBottom: '1.75rem' }}>
              <span className="section-eyebrow">
                <Briefcase size={15} />
                Experience
              </span>
              <h2 className="section-title">Internship</h2>
            </div>

            {experienceData.map((exp) => (
              <article key={exp.id} className="glass-card timeline-card">
                <div>
                  <h3 className="project-title" style={{ marginTop: 0 }}>
                    {exp.position} — {exp.company}
                  </h3>
                  <div className="timeline-meta" style={{ marginTop: '0.5rem' }}>
                    <span>
                      <MapPin size={14} color="var(--accent-cyan)" />
                      {exp.location}
                    </span>
                    <span>
                      <Calendar size={14} color="var(--accent-cyan)" />
                      Duration: {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Editable Responsibilities Area */}
                <div className="editable-box">
                  <div className="editable-header">
                    <span className="editable-title">Responsibilities &amp; Key Learnings</span>
                    {!isEditing ? (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setIsEditing(true)}
                      >
                        <Edit3 size={13} />
                        {notes ? 'Edit' : 'Add Details'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={handleSave}
                      >
                        <Save size={13} />
                        Save
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <textarea
                      className="editable-textarea"
                      placeholder="Add your real internship responsibilities and learnings here (saved in your browser, or edit src/data/portfolioData.js permanently)..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  ) : notes.trim() ? (
                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.92rem',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {notes}
                    </p>
                  ) : exp.responsibilities.length > 0 ? (
                    <ul className="project-features">
                      {exp.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                      Editable area: Click &ldquo;Add Details&rdquo; above or update{' '}
                      <code>src/data/portfolioData.js</code> to list your internship
                      responsibilities.
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Education Column */}
          <div id="education">
            <div className="section-header" style={{ marginBottom: '1.75rem' }}>
              <span className="section-eyebrow">
                <GraduationCap size={15} />
                Education
              </span>
              <h2 className="section-title">Academic Background</h2>
            </div>

            {educationData.map((edu) => (
              <article key={edu.id} className="glass-card timeline-card">
                <div>
                  <h3 className="project-title" style={{ marginTop: 0 }}>
                    {edu.degree}
                  </h3>
                  <div className="timeline-meta" style={{ marginTop: '0.5rem' }}>
                    <span>
                      <Calendar size={14} color="var(--accent-cyan)" />
                      Graduation Year: {edu.graduationYear}
                    </span>
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  {edu.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
