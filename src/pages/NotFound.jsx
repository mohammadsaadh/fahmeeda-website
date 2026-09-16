import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Fahmeeda Ather"
        description="The page you're looking for doesn't exist."
        path="/404"
        noindex
      />
      <section className="section" style={{ textAlign: 'center', padding: '8rem 0' }}>
        <div className="container">
          <span className="eyebrow">404</span>
          <h1>Page Not Found</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
            The page you\u2019re looking for doesn\u2019t exist or has moved.
          </p>
          <Link to="/" className="btn btn--primary">
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
