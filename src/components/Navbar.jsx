import { useState } from 'react';
import { PROJECT_INFO } from '../data/projectData';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#highlights', label: 'Highlights' },
  { href: '#location', label: 'Location' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({ onEnquireClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand-lockup" aria-label="Awadh Enclave Aliganj Home">
          {/* Project Leaf Badge */}
          <div className="project-badge">
            <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="16" fill="#22c55e" />
              <path
                d="M18 8c-5 4-7 9-5 14 2-3 5-5 8-6-2 3-3 6-3 10 5-3 8-8 6-14-1-2-3-3-6-4z"
                fill="#ffffff"
              />
            </svg>
            <span className="project-badge-label">
              Aliganj
              <br />
              Greens
            </span>
          </div>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={onEnquireClick}
          >
            Enquire Now
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={handleNavClick}>
              {link.label}
            </a>
          ))}
          <a href={`tel:${PROJECT_INFO.phoneDisplay.replace(/\s+/g, '')}`} onClick={handleNavClick}>
            Call {PROJECT_INFO.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
