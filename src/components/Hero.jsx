import { useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Play, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const consoleSnippets = {
  sql: {
    label: 'profile.sql',
    code: `SELECT full_name, role, education, internship
FROM data_analysts
WHERE full_name = 'Althaf Bin Ilyas'
  AND status = 'Open to Work';`,
    rows: [
      { col1: 'Althaf Bin Ilyas', col2: 'Aspiring Data Analyst', col3: 'BCA (2026)', col4: 'Febno (3 Mo)' },
    ],
    headers: ['full_name', 'role', 'education', 'internship'],
  },
  python: {
    label: 'skills.py',
    code: `analyst = {
    "name": "Althaf Bin Ilyas",
    "skills": ["Excel", "SQL", "Power BI", "Python", "Machine Learning"],
    "goal": "Turning Data Into Insights"
}
print(analyst["skills"])`,
    rows: [
      { col1: 'Excel (Adv)', col2: 'SQL (Adv)', col3: 'Power BI & Python', col4: 'ML (Interm)' },
    ],
    headers: ['tool_1', 'tool_2', 'tool_3', 'tool_4'],
  },
  excel: {
    label: 'summary.xlsx',
    code: `=IF(AND(Degree="BCA 2026", Internship="3 Months"),
    "Ready for Entry-Level Data Analyst Role",
    "Learning & Growing")`,
    rows: [
      { col1: 'BCA 2026', col2: 'Febno Technologies', col3: 'Calicut, Kerala', col4: 'Ready' },
    ],
    headers: ['degree', 'company', 'location', 'status'],
  },
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState('sql');
  const [showResult, setShowResult] = useState(true);

  const current = consoleSnippets[activeTab];

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            <span>Open to Entry-Level Data Analyst Roles</span>
          </div>

          <h1 className="hero-greeting">
            Hi, I&apos;m <span className="gradient-text">{personalInfo.fullName}</span>
          </h1>

          <p className="hero-headline">{personalInfo.headline}</p>

          <p className="hero-intro">{personalInfo.shortIntro}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
            <a
              href={`/${personalInfo.cvFileName}`}
              download={personalInfo.cvFileName}
              className="btn btn-secondary"
            >
              <Download size={17} />
              Download CV
            </a>
          </div>

          <div className="hero-socials" aria-label="Social links">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a href={`mailto:${personalInfo.email}`} className="social-pill">
              <Mail size={16} />
              Email
            </a>
          </div>
        </div>

        <aside className="glass-card analytics-panel" aria-label="Interactive Data Analyst Console">
          <div className="panel-topbar">
            <div className="panel-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="console-tabs" role="tablist" aria-label="Analyst tool view">
              {Object.entries(consoleSnippets).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  className={`console-tab ${activeTab === key ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(key);
                    setShowResult(true);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="kpi-grid">
            <div className="kpi-box">
              <div className="kpi-label">Education</div>
              <div className="kpi-value">BCA, 2026</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Internship</div>
              <div className="kpi-value">3 Months</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Core Tools</div>
              <div className="kpi-value">Excel · SQL · BI</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Language</div>
              <div className="kpi-value">Python</div>
            </div>
          </div>

          <pre className="code-preview" style={{ margin: 0 }}>
            <code>{current.code}</code>
          </pre>

          <div className="console-run-row">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
              }}
            >
              <Terminal size={14} color="var(--accent-cyan)" />
              Interactive Analyst Console
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowResult((prev) => !prev)}
            >
              <Play size={13} />
              {showResult ? 'Hide Output' : 'Run Query'}
            </button>
          </div>

          {showResult && (
            <div className="console-output">
              <table className="output-table">
                <thead>
                  <tr>
                    {current.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {current.rows.map((r, idx) => (
                    <tr key={idx}>
                      <td>{r.col1}</td>
                      <td>{r.col2}</td>
                      <td>{r.col3}</td>
                      <td>{r.col4}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div
            style={{
              marginTop: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
            }}
          >
            <Sparkles size={15} color="var(--accent-cyan)" />
            <span>Focused on clean data, structured queries &amp; continuous growth</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
