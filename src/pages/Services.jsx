import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import CTASection from '../components/CTASection';
import { SERVICES } from '../data/services';
import { webPageSchema, breadcrumbSchema } from '../data/schema';

export default function Services() {
  const title = 'Technical SEO, AEO & GEO Services | Fahmeeda Ather';
  const description =
    'SEO, Answer Engine Optimization, and Generative Engine Optimization services designed around one outcome: qualified pipeline for B2B, SaaS, and service businesses.';

  return (
    <>
      <SEO
        title={title}
        description={description}
        path="/services"
        jsonLd={[
          webPageSchema({ path: '/services', title, description }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />

      <section className="page-hero">
        <span className="eyebrow">What I Offer</span>
        <h1>Search consulting for B2B growth teams</h1>
        <p>Start with a search and enquiry audit. Receive an annotated review of priority pages, a ranked implementation plan and a measurement brief for your team. Scope and timing are agreed on the strategy call.</p>
      </section>

      {SERVICES.map((service, index) => (
        <section
          className="service-detail"
          id={service.id}
          aria-labelledby={`${service.id}-heading`}
          key={service.id}
        >
          <div className="container">
            <div className={`service-detail-grid${index % 2 === 1 ? ' reversed' : ''}`}>
              <div>
                <div className="service-detail-icon-wrap" aria-hidden="true">
                  {service.icon}
                </div>
                <h2 id={`${service.id}-heading`}>{service.name}</h2>
                <p>{service.problem}</p>
                <p>{service.solution}</p>

                <h3 style={{ marginBottom: '1.25rem', fontSize: 'var(--text-xl)' }}>Process</h3>
                <div className="process-list">
                  {service.process.map((step, i) => (
                    <div className="process-item" key={step.title}>
                      <div className="process-num">{i + 1}</div>
                      <div className="process-text">
                        <strong>{step.title}</strong>
                        <span>{step.text}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <Link to="/contact" className="btn btn--primary">
                  Talk About {service.shortName} →
                </Link>
              </div>

              <div>
                <Reveal as="div" className="card" style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ marginBottom: '1rem' }}>What's Included</h4>
                  <ul className="service-benefits">
                    {service.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal
                  as="div"
                  className="card"
                  style={{ background: 'rgba(11,87,208,0.04)', borderColor: 'rgba(11,87,208,0.15)' }}
                >
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
                    <strong style={{ color: 'var(--color-accent)' }}>Best for:</strong> {service.bestFor}
                  </p>
                </Reveal>

                {service.note && (
                  <Reveal as="div" className="card" style={{ marginTop: '1.5rem' }}>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
                      {service.note}
                    </p>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTASection
        eyebrow="Not Sure Where to Start?"
        title="Not Sure Which Service Is Right for You?"
        text="Book a free strategy call. We'll look at your current visibility together and figure out the right starting point."
      />
    </>
  );
}
