import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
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

const heroTechStack = [
  'Microsoft Excel',
  'SQL',
  'Power BI',
  'Python',
  'Machine Learning',
  'React & Vite',
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('sql');
  const [showResult, setShowResult] = useState(true);

  const current = consoleSnippets[activeTab];

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-status hero-anim hero-delay-1">
            <span className="status-dot" aria-hidden="true" />
            <span>Open to Entry-Level Data Analyst Roles</span>
          </div>

          <h1 className="hero-greeting hero-anim hero-delay-2">
            Hi, I&apos;m <span className="gradient-text">{personalInfo.fullName}</span>
          </h1>

          <p className="hero-headline hero-anim hero-delay-3">{personalInfo.headline}</p>

          <p className="hero-intro hero-anim hero-delay-4">{personalInfo.shortIntro}</p>

          <div className="hero-cta hero-anim hero-delay-5">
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

          <div className="hero-socials hero-anim hero-delay-6" aria-label="Social links">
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

          <div className="hero-tech-strip hero-anim hero-delay-6" aria-label="Core technologies">
            {heroTechStack.map((tech) => (
              <span key={tech} className="hero-tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <aside
          className="glass-card analytics-panel hero-anim hero-delay-3"
          aria-label="Interactive Data Analyst Console"
        >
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

          <div className="hero-chart-box" aria-hidden="true">
            <div className="hero-chart-header">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-cyan)' }}>
                <Activity size={13} />
                analytics_pipeline.view
              </span>
              <span>Clean &rarr; Query &rarr; Visualize</span>
            </div>
            <svg viewBox="0 0 360 54" width="100%" height="54" fill="none">
              <defs>
                <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="heroStrokeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="55%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
              <path
                d="M 8 44 C 52 40, 74 26, 114 30 C 154 34, 182 14, 224 18 C 266 22, 304 8, 352 10 L 352 52 L 8 52 Z"
                fill="url(#heroAreaGrad)"
              />
              <path
                className="chart-line-path"
                d="M 8 44 C 52 40, 74 26, 114 30 C 154 34, 182 14, 224 18 C 266 22, 304 8, 352 10"
                stroke="url(#heroStrokeGrad)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="114" cy="30" r="3.2" fill="#22d3ee" />
              <circle cx="224" cy="18" r="3.2" fill="#3b82f6" />
              <circle cx="352" cy="10" r="3.8" fill="#22d3ee" />
            </svg>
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
              <div className="kpi-label">Language &amp; ML</div>
              <div className="kpi-value">Python · ML</div>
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
