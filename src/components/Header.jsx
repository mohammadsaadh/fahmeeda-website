import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../data/nav';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className={`site-header${scrolled ? ' scrolled' : ''}`} role="banner">
        <div className="container">
          <div className="header-inner">
            <NavLink to="/" className="header-logo" aria-label="Fahmeeda Ather — Home">
              <span className="logo-name">Fahmeeda Ather</span>
              <span className="logo-title">SEO, AEO &amp; GEO Consultant</span>
            </NavLink>

            <nav className="main-nav" role="navigation" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <NavLink to="/contact" className="btn btn--primary header-cta">
              Book a Strategy Call
            </NavLink>

            <button
              className={`nav-toggle${menuOpen ? ' open' : ''}`}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        role="navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            onClick={closeMenu}
          >
            {link.label}
          </NavLink>
        ))}
        <NavLink to="/contact" className="btn btn--primary" onClick={closeMenu}>
          Book a Strategy Call
        </NavLink>
      </nav>
    </>
  );
}
