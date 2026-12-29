import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, scrolled, onOpenCvModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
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
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm btn-cv-desktop"
            onClick={onOpenCvModal}
          >
            <Download size={16} />
            Download CV
          </button>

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
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ marginTop: '0.5rem', width: '100%' }}
            onClick={() => {
              setMobileOpen(false);
              onOpenCvModal();
            }}
          >
            <Download size={16} />
            Download CV
          </button>
        </div>
      )}
    </header>
  );
}
