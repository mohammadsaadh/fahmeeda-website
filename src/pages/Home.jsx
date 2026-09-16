import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import FAQAccordion from '../components/FAQAccordion';
import { SERVICES } from '../data/services';
import { FAQS_HOME } from '../data/faqs';
import { personSchema, professionalServiceSchema, websiteSchema, webPageSchema, faqPageSchema } from '../data/schema';

const AUDIENCES = [
  {
    icon: '🏢',
    title: 'B2B Companies',
    text: 'Complex buying cycles where being found — and trusted — early in research directly shapes the pipeline.',
  },
  {
    icon: '💻',
    title: 'SaaS Companies',
    text: 'Category and comparison searches where AI-generated answers increasingly decide the shortlist.',
  },
  {
    icon: '🤝',
    title: 'Service Businesses',
    text: 'Inbound-dependent businesses where visibility on Google and in AI answers is the top of the funnel.',
  },
];

const WHY_POINTS = [
  {
    icon: '📊',
    title: 'Data First, Always',
    text: 'Every recommendation is grounded in your actual site data, competitors, and buyers — not industry averages.',
  },
  {
    icon: '🎯',
    title: 'Pipeline Over Vanity Metrics',
    text: 'Rankings and traffic matter only insofar as they turn into qualified pipeline. Conversion is part of the strategy from day one.',
  },
  {
    icon: '🔬',
    title: 'Built for a Changing Landscape',
    text: 'Search isn\u2019t static — Google and AI systems evolve constantly. The strategy is built to adapt with them, not around a single algorithm snapshot.',
  },
];

export default function Home() {
  const title = 'SEO, AEO & GEO Consultant for B2B & SaaS | Fahmeeda Ather';
  const description =
    'Fahmeeda Ather helps B2B, SaaS, and service businesses turn search and AI visibility into qualified pipeline through SEO, Answer Engine Optimization, and Generative Engine Optimization.';

  return (
    <>
      <SEO
        title={title}
        description={description}
        path="/"
        jsonLd={[
          personSchema,
          professionalServiceSchema,
          websiteSchema,
          webPageSchema({ path: '/', title, description }),
          faqPageSchema(FAQS_HOME),
        ]}
      />

      {/* HERO */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <span className="hero-eyebrow">SEO + AEO + GEO</span>
              <h1 id="hero-heading">
                Get Found on Google. Get Cited by AI.
                <span className="highlight"> Get Chosen by Your Buyers.</span>
              </h1>
              <p className="hero-sub">
                I help B2B, SaaS, and service businesses turn search and AI visibility into
                qualified pipeline through SEO, Answer Engine Optimization, and Generative
                Engine Optimization.
              </p>
              <div className="hero-ctas">
                <Link to="/contact" className="btn btn--primary btn--lg">
                  Book a Strategy Call
                </Link>
                <Link to="/case-studies" className="btn btn--outline">
                  See Case Studies
                </Link>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="visibility-card">
                <div className="visibility-header">
                  <span className="analytics-title">One Visibility Strategy</span>
                  <span className="analytics-period">SEO · AEO · GEO</span>
                </div>
                <div className="visibility-flow">
                  <div className="flow-step">
                    <span className="flow-icon">🔎</span>
                    <span>Found on Google</span>
                  </div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-step">
                    <span className="flow-icon">💬</span>
                    <span>Answered directly</span>
                  </div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-step">
                    <span className="flow-icon">✨</span>
                    <span>Cited by AI</span>
                  </div>
                  <div className="flow-arrow">→</div>
                  <div className="flow-step flow-step--final">
                    <span className="flow-icon">🚀</span>
                    <span>Qualified pipeline</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO I HELP */}
      <section className="section" aria-labelledby="who-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Who I Help</span>
            <h2 id="who-heading">Built for Businesses That Depend on Inbound</h2>
            <p>If qualified leads need to find you before you find them, this is for you.</p>
          </Reveal>

          <div className="problem-grid">
            {AUDIENCES.map((a, i) => (
              <Reveal as="div" className="problem-card" delay={(i % 4) + 1} key={a.title}>
                <div className="problem-icon" aria-hidden="true">
                  {a.icon}
                </div>
                <div className="problem-content">
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CHANGING SEARCH LANDSCAPE */}
      <section className="section section--soft" aria-labelledby="landscape-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">The Shift</span>
            <h2 id="landscape-heading">The Search Landscape Has Changed</h2>
            <p>Traditional SEO alone no longer covers how buyers actually discover brands.</p>
          </Reveal>

          <div className="problem-grid">
            <Reveal as="div" className="problem-card" delay={1}>
              <div className="problem-icon" aria-hidden="true">
                📉
              </div>
              <div className="problem-content">
                <h3>Zero-Click Search Is Growing</h3>
                <p>More searches now end on the results page itself — in a featured snippet or AI overview — without a click through to any website.</p>
              </div>
            </Reveal>
            <Reveal as="div" className="problem-card" delay={2}>
              <div className="problem-icon" aria-hidden="true">
                🤖
              </div>
              <div className="problem-content">
                <h3>AI Tools Are a Research Starting Point</h3>
                <p>Buyers increasingly ask AI assistants to summarize or recommend options before visiting a single website.</p>
              </div>
            </Reveal>
            <Reveal as="div" className="problem-card" delay={3}>
              <div className="problem-icon" aria-hidden="true">
                🧩
              </div>
              <div className="problem-content">
                <h3>Structure Now Matters as Much as Keywords</h3>
                <p>How clearly your content and entity signals are structured affects whether machines can understand — and surface — your brand at all.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEO + AEO + GEO */}
      <section className="section" aria-labelledby="seo-aeo-geo-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">One Integrated Strategy</span>
            <h2 id="seo-aeo-geo-heading">SEO + AEO + GEO</h2>
            <p>Three disciplines, one visibility strategy — not three unrelated services.</p>
          </Reveal>

          <div className="framework-steps" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <Reveal as="div" className="step-item">
              <div className="step-number" aria-hidden="true">
                SEO
              </div>
              <div className="step-content">
                <h3>SEO gets you found.</h3>
                <p>{SERVICES[0].problem}</p>
              </div>
            </Reveal>
            <Reveal as="div" className="step-item">
              <div className="step-number" aria-hidden="true">
                AEO
              </div>
              <div className="step-content">
                <h3>AEO helps you get answered.</h3>
                <p>{SERVICES[1].problem}</p>
              </div>
            </Reveal>
            <Reveal as="div" className="step-item">
              <div className="step-number" aria-hidden="true">
                GEO
              </div>
              <div className="step-content">
                <h3>GEO helps you get mentioned by AI.</h3>
                <p>{SERVICES[2].problem}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section--soft" aria-labelledby="services-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">What I Offer</span>
            <h2 id="services-heading">Services Built Around Your Growth</h2>
            <p>Focused, strategic engagements — not a retainer that collects dust.</p>
          </Reveal>

          <div className="services-grid">
            {SERVICES.map((service, i) => (
              <ServiceCard service={service} delay={(i % 3) + 1} key={service.id} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY WORK WITH FAHMEEDA */}
      <section className="section" aria-labelledby="why-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">How I Work</span>
            <h2 id="why-heading">Why Work With Fahmeeda</h2>
          </Reveal>

          <div className="philosophy-grid">
            {WHY_POINTS.map((p, i) => (
              <Reveal as="div" className="philosophy-item" delay={(i % 3) + 1} key={p.title}>
                <div className="philosophy-icon" aria-hidden="true">
                  {p.icon}
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF / CASE STUDIES TEASER */}
      <section className="section section--soft" aria-labelledby="proof-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Proof of Approach</span>
            <h2 id="proof-heading">How Engagements Are Structured</h2>
            <p>See how a typical SEO + AEO + GEO engagement is scoped, and what it\u2019s designed to influence.</p>
          </Reveal>
          <Reveal as="div" style={{ textAlign: 'center' }}>
            <Link to="/case-studies" className="btn btn--outline btn--lg">
              View Case Studies
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container container--narrow">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Common Questions</span>
            <h2 id="faq-heading">Frequently Asked Questions</h2>
          </Reveal>
          <FAQAccordion faqs={FAQS_HOME} />
        </div>
      </section>

      <CTASection
        title="Ready to Grow Your Search & AI Visibility?"
        text="Book a free strategy call. We'll review your current visibility and outline what a focused SEO, AEO, and GEO roadmap could look like for your business."
      />
    </>
  );
}
