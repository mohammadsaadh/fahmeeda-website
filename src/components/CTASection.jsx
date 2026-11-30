import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function CTASection({
  eyebrow = 'Ready to Grow?',
  title,
  text,
  primaryLabel = 'Book a Strategy Call',
  primaryTo = '/contact',
  secondaryLabel = 'Read the sample audit',
  secondaryTo = '/case-studies',
}) {
  return (
    <section className="section section--soft" aria-labelledby="cta-heading">
      <div className="container">
        <Reveal className="final-cta">
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="cta-heading">{title}</h2>
          {text && <p>{text}</p>}
          <div className="final-cta-buttons">
            <Link to={primaryTo} className="btn btn--primary btn--lg">
              {primaryLabel}
            </Link>
            {secondaryLabel && (
              <Link to={secondaryTo} className="btn btn--outline btn--lg">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
