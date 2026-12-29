import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenCvModal }) {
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
            <button type="button" className="btn btn-secondary" onClick={onOpenCvModal}>
              <Download size={17} />
              Download CV
            </button>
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

        <aside className="glass-card analytics-panel" aria-label="Profile analytics summary">
          <div className="panel-topbar">
            <div className="panel-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="panel-tag">analyst_profile.sql</span>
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

          <div className="code-preview">
            <code>
              <span className="code-kw">SELECT</span> full_name, role, education
              <br />
              <span className="code-kw">FROM</span> candidates
              <br />
              <span className="code-kw">WHERE</span> name ={' '}
              <span className="code-str">&apos;Althaf Bin Ilyas&apos;</span>
              <br />
              &nbsp;&nbsp;<span className="code-kw">AND</span> ready_to_learn ={' '}
              <span className="code-str">TRUE</span>;
            </code>
          </div>

          <div
            style={{
              marginTop: '1rem',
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
