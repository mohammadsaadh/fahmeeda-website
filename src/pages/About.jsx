import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import CTASection from '../components/CTASection';
import { personSchema, webPageSchema, breadcrumbSchema } from '../data/schema';

const PHILOSOPHY = [
  {
    icon: '📊',
    title: 'Data First, Always',
    text: 'Every recommendation is grounded in your actual site data, your market, and your buyers — not assumptions or industry averages.',
  },
  {
    icon: '🎯',
    title: 'Pipeline Over Rankings',
    text: 'Rankings don\u2019t pay salaries — qualified pipeline does. Position on page one matters only insofar as it drives real business outcomes.',
  },
  {
    icon: '🔬',
    title: 'Always Adapting',
    text: 'Search isn\u2019t static — Google and AI engines change constantly. The strategy stays current with algorithm shifts and emerging AEO/GEO signals.',
  },
];

export default function About() {
  const title = 'About Fahmeeda Ather | SEO, AEO & GEO Consultant';
  const description =
    'Fahmeeda Ather is a specialist SEO, AEO, and GEO consultant focused on helping B2B, SaaS, and service businesses build search and AI visibility that turns into qualified pipeline.';

  return (
    <>
      <SEO
        title={title}
        description={description}
        path="/about"
        jsonLd={[
          personSchema,
          webPageSchema({ path: '/about', title, description }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <section className="page-hero">
        <span className="eyebrow">The Consultant</span>
        <h1>About Fahmeeda Ather</h1>
        <p>SEO, Answer Engine Optimization &amp; Generative Engine Optimization specialist.</p>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-intro-grid">
            <Reveal as="div" className="about-photo-wrap">
              <div
                className="about-photo"
                role="img"
                aria-label="Fahmeeda Ather — SEO, AEO & GEO Consultant"
              >
                👩‍💻
              </div>
            </Reveal>

            <Reveal as="div" className="about-content" delay={2}>
              <span className="eyebrow">Hello, I'm</span>
              <h2>Fahmeeda Ather</h2>
              <p className="about-tagline">SEO, AEO &amp; GEO Consultant</p>

              <p className="about-bio">
                I work as a specialist consultant, not a generic agency — focused specifically
                on the intersection of traditional search visibility and the emerging AI-powered
                discovery landscape.
              </p>

              <p className="about-bio">
                My approach centers on one question for every engagement: does this actually
                move qualified pipeline? Rankings, traffic, and AI citations are meaningful
                only when they lead there — so strategy, measurement, and reporting are all
                built around that outcome from day one.
              </p>

              <p className="about-bio">
                I work with a small number of B2B, SaaS, and service businesses at a time, so
                every engagement gets a strategy built around that business specifically — not
                a templated playbook.
              </p>

              <div className="expertise-tags">
                <span className="tag">Technical SEO</span>
                <span className="tag">Answer Engine Optimization</span>
                <span className="tag">Generative Engine Optimization</span>
                <span className="tag">Content Strategy</span>
                <span className="tag">Schema Markup</span>
                <span className="tag">Entity &amp; Authority Signals</span>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn--primary">
                  Work With Me
                </Link>
                <Link to="/case-studies" className="btn btn--outline">
                  See My Approach
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="phil-heading">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">How I Work</span>
            <h2 id="phil-heading">Consulting Philosophy</h2>
            <p>Three principles that guide every engagement.</p>
          </Reveal>

          <div className="philosophy-grid">
            {PHILOSOPHY.map((p, i) => (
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

      <CTASection
        eyebrow="Let's Work Together"
        title="Ready to Start Growing?"
        text="Book a free strategy call. I'll review your current search performance and outline a clear next step."
      />
    </>
  );
}
