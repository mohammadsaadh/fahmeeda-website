import { Link } from 'react-router-dom';
import { SOCIAL_LINKS, CONTACT_EMAIL } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="header-logo">
              <span className="logo-name">Fahmeeda Ather</span>
              <span className="logo-title">SEO, AEO &amp; GEO Consultant</span>
            </Link>
            <p className="footer-tagline">
              Helping B2B, SaaS, and service businesses turn search and AI visibility into
              qualified pipeline.
            </p>
            <div className="social-links">
              <a
                href={SOCIAL_LINKS.linkedin}
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href={SOCIAL_LINKS.x}
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
              >
                𝕏
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <div className="footer-links">
              <Link to="/services/technical-seo">SEO Strategy</Link>
              <Link to="/services/answer-engine-optimization">Answer Engine Optimization</Link>
              <Link to="/services/ai-search-visibility">Generative Engine Optimization</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <div className="footer-links">
              <Link to="/about">About Fahmeeda</Link>
              <Link to="/case-studies">Sample audit</Link>
              <Link to="/blog">Field notes</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Get in Touch</h4>
            <div className="footer-links">
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <Link to="/contact">Book a Strategy Call</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Fahmeeda Ather. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
