import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          &copy; {new Date().getFullYear()} {personalInfo.fullName}. Aspiring Data Analyst.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="nav-link"
          >
            <Github size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="nav-link"
          >
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${personalInfo.email}`} aria-label="Email" className="nav-link">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
