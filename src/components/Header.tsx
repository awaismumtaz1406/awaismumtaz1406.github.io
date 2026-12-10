import React, { useState } from 'react';
import type { ServiceFilter } from './Services';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
  onSelectService: (filter: ServiceFilter) => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  activeSection,
  onSelectService,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const servicesOpen = servicesHovered || servicesPinned;
  const closeServices = () => { setServicesHovered(false); setServicesPinned(false); };
  const serviceLinks = [
    { id: 'all', label: 'All Services' },
    { id: 'website', label: 'Custom Web Development' },
    { id: 'qa', label: 'SQA & Testing Audits' },
  ] as const;

  const toggleMobileMenu = () => {
    const nextState = !mobileMenuOpen;
    setMobileMenuOpen(nextState);
    if (nextState) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <header className="nav">
        <div className="wrap nav-inner">
          {/* Zone 1: Logo / Brand */}
          <a href="#hero" className="nav-brand" aria-label="Awais Mumtaz Home">
            <span className="brand-name">Awais Mumtaz</span>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav aria-label="Primary Navigation">
            <ul className="nav-links" role="list">
              <li className="nav-service-menu" onMouseEnter={() => setServicesHovered(true)} onMouseLeave={() => setServicesHovered(false)}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeServices(); }}
                onKeyDown={(event) => { if (event.key === 'Escape') { closeServices(); event.currentTarget.querySelector('button')?.focus(); } }}>
                <button type="button" className={`nav-service-toggle${activeSection === 'services' ? ' active' : ''}`}
                  aria-expanded={servicesOpen} aria-controls="desktop-service-menu" onClick={() => { if (servicesPinned) closeServices(); else setServicesPinned(true); }}>
                  Services <span aria-hidden="true">▾</span>
                </button>
                {servicesOpen && (
                  <ul id="desktop-service-menu" className="nav-service-dropdown">
                    {serviceLinks.map((link) => (
                      <li key={link.id}><a href="#services" onClick={() => { onSelectService(link.id); closeServices(); }}>{link.label}</a></li>
                    ))}
                  </ul>
                )}
              </li>
              <li>
                <a
                  href="#client-work"
                  className={activeSection === 'client-work' ? 'active' : ''}
                >
                  Client Work
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className={activeSection === 'projects' ? 'active' : ''}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className={activeSection === 'experience' ? 'active' : ''}
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#leadership"
                  className={activeSection === 'leadership' ? 'active' : ''}
                >
                  Leadership
                </a>
              </li>
              <li>
                <a
                  href="#certifications"
                  className={activeSection === 'certifications' ? 'active' : ''}
                >
                  Certifications
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={activeSection === 'contact' ? 'active' : ''}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Zone 3: Actions */}
          <div className="nav-actions">
            <button
              id="themeToggle"
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label="Toggle Theme"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              <span className="theme-icon">
                {theme === 'light' ? '🌙' : '☀️'}
              </span>
            </button>

            <a
              href="#contact"
              className="btn btn-primary"
            >
              <span>Start a Project</span>
            </a>

            <button
              className="hamburger"
              id="hamburger"
              type="button"
              onClick={toggleMobileMenu}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
                <rect y="0" width="22" height="2" rx="1" fill="currentColor" />
                <rect y="7" width="22" height="2" rx="1" fill="currentColor" />
                <rect y="14" width="22" height="2" rx="1" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}
        id="mobileNav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Menu"
      >
        <button
          className="mobile-nav-close"
          id="closeNav"
          type="button"
          onClick={closeMobileMenu}
          aria-label="Close Mobile Menu"
        >
          &#x2715;
        </button>
        <details className="mobile-service-menu">
          <summary>Services <span aria-hidden="true">▾</span></summary>
          {serviceLinks.map((link) => (
            <a key={link.id} href="#services" onClick={() => { onSelectService(link.id); closeMobileMenu(); }}>{link.label}</a>
          ))}
        </details>
        <a href="#client-work" onClick={closeMobileMenu}>
          Client Work
        </a>
        <a href="#projects" onClick={closeMobileMenu}>
          Projects
        </a>
        <a href="#experience" onClick={closeMobileMenu}>
          Experience
        </a>
        <a href="#leadership" onClick={closeMobileMenu}>
          Leadership
        </a>
        <a href="#certifications" onClick={closeMobileMenu}>
          Certifications
        </a>
        <a href="#contact" onClick={closeMobileMenu}>
          Contact
        </a>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={closeMobileMenu}
            style={{ justifyContent: 'center' }}
          >
            <span>Start a Project</span>
          </a>
        </div>
      </div>
    </>
  );
};
