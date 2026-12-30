import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, scrolled, onSelectSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    if (onSelectSection) {
      onSelectSection(id);
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="brand-logo" aria-label="Althaf Bin Ilyas Home">
          <span className="brand-badge">AB</span>
          <span>Althaf Bin Ilyas</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => handleLinkClick(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={`/${personalInfo.cvFileName}`}
            download={personalInfo.cvFileName}
            className="btn btn-primary btn-sm btn-cv-desktop"
          >
            <Download size={16} />
            Download CV
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => handleLinkClick(item.id)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`/${personalInfo.cvFileName}`}
            download={personalInfo.cvFileName}
            className="btn btn-primary btn-sm"
            style={{ marginTop: '0.5rem', width: '100%' }}
            onClick={() => setMobileOpen(false)}
          >
            <Download size={16} />
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
