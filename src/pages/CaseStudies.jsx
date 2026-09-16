import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import CTASection from '../components/CTASection';
import { webPageSchema, breadcrumbSchema } from '../data/schema';

const ENGAGEMENT_STEPS = [
  {
    title: 'Situation',
    text: 'Understanding the business, its buyers, and its current search and AI visibility — including where it\u2019s already strong and where it\u2019s falling short.',
  },
  {
    title: 'Challenge',
    text: 'Identifying the specific gaps — technical, content, or structural — that are limiting visibility or preventing qualified traffic from converting.',
  },
  {
    title: 'Approach',
    text: 'Scoping a strategy across SEO, AEO, and GEO that\u2019s specific to that business\u2019s buyers, competitors, and goals — not a templated checklist.',
  },
  {
    title: 'Work',
    text: 'Executing the strategy: technical fixes, content architecture, structured data, and the ongoing iteration search and AI systems require.',
  },
  {
    title: 'Outcome',
    text: 'Tracking the metrics that actually matter for the business — organic visibility, answer/citation presence, and qualified inbound leads — and reporting on them honestly.',
  },
];

const TRACKED_METRICS = [
  { icon: '🔎', label: 'Organic search visibility' },
  { icon: '💬', label: 'Answer & featured-snippet presence' },
  { icon: '✨', label: 'AI citation & mention signals (where measurable)' },
  { icon: '🎯', label: 'Qualified inbound leads' },
];

export default function CaseStudies() {
  const title = 'SEO, AEO & GEO Case Studies | Fahmeeda Ather';
  const description =
    'How SEO, AEO, and GEO engagements are scoped and evaluated for B2B, SaaS, and service businesses — and what a client case study on this site will include.';

  return (
    <>
      <SEO
        title={title}
        description={description}
        path="/case-studies"
        jsonLd={[
          webPageSchema({ path: '/case-studies', title, description }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Case Studies', path: '/case-studies' },
          ]),
        ]}
      />

      <section className="page-hero">
        <span className="eyebrow">Proof of Work</span>
        <h1>Case Studies &amp; Client Results</h1>
        <p>Detailed, named client case studies are being prepared for this page.</p>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <Reveal as="div" className="card" style={{ marginBottom: '3rem' }}>
            <h3 style={{ marginBottom: '0.75rem' }}>A note on this page</h3>
            <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
              This section is intentionally honest rather than filled with placeholder numbers:
              specific client results haven\u2019t been published here yet. What follows is how an
              engagement is actually structured and evaluated — and on a strategy call, real,
              relevant experience can be discussed directly.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="approach-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">How an Engagement Works</span>
            <h2 id="approach-heading">Situation → Challenge → Approach → Work → Outcome</h2>
            <p>The framework every engagement follows, regardless of industry.</p>
          </Reveal>

          <div className="framework-steps" style={{ maxWidth: '800px', margin: '0 auto' }}>
            {ENGAGEMENT_STEPS.map((step, i) => (
              <Reveal as="div" className="step-item" key={step.title}>
                <div className="step-number" aria-hidden="true">
                  {i + 1}
                </div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="metrics-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">What Gets Tracked</span>
            <h2 id="metrics-heading">What a Real Case Study Will Report On</h2>
            <p>These are the categories of outcomes tracked in every engagement — not a promise of specific results.</p>
          </Reveal>

          <div className="problem-grid">
            {TRACKED_METRICS.map((m, i) => (
              <Reveal as="div" className="problem-card" delay={(i % 4) + 1} key={m.label}>
                <div className="problem-icon" aria-hidden="true">
                  {m.icon}
                </div>
                <div className="problem-content">
                  <h3>{m.label}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Want to Know More?"
        title="Want to Talk Through Relevant Experience?"
        text="Book a free strategy call — relevant experience and approach for your specific situation can be discussed directly."
        secondaryLabel="View Services"
        secondaryTo="/services"
      />
    </>
  );
}
