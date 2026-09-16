import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import CustomCalendar from '../components/CustomCalendar';
import ContactForm from '../components/ContactForm';
import FAQAccordion from '../components/FAQAccordion';
import { FAQS_CONTACT } from '../data/faqs';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../data/siteConfig';
import { webPageSchema, breadcrumbSchema, faqPageSchema } from '../data/schema';

export default function Contact() {
  const title = 'Contact Fahmeeda Ather | Book a Strategy Call';
  const description =
    'Book a free SEO, AEO & GEO strategy call, or send a message to discuss how to turn search and AI visibility into qualified pipeline.';

  return (
    <>
      <SEO
        title={title}
        description={description}
        path="/contact"
        jsonLd={[
          webPageSchema({ path: '/contact', title, description }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
          faqPageSchema(FAQS_CONTACT),
        ]}
      />

      <section className="page-hero">
        <span className="eyebrow">Get in Touch</span>
        <h1>Book a Strategy Call</h1>
        <p>
          Book a free strategy call or send a message. No sales pressure — just a genuine
          conversation about what\u2019s possible for your business.
        </p>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal as="div">
              <h2>How Can I Help?</h2>
              <p>
                Whether you\u2019re looking for full SEO, AEO, and GEO support, a second opinion
                on your current strategy, or want to understand what AI visibility could mean
                for your brand — let\u2019s have a conversation.
              </p>

              <div className="contact-methods">
                <a href={`mailto:${CONTACT_EMAIL}`} className="contact-method">
                  <div className="contact-method-icon" aria-hidden="true">
                    ✉️
                  </div>
                  <div className="contact-method-text">
                    <strong>Email Me Directly</strong>
                    <span>{CONTACT_EMAIL}</span>
                  </div>
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  className="contact-method"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="contact-method-icon" aria-hidden="true">
                    💼
                  </div>
                  <div className="contact-method-text">
                    <strong>Connect on LinkedIn</strong>
                    <span>View profile</span>
                  </div>
                </a>
              </div>

              <div className="card">
                <h4 style={{ marginBottom: '1rem' }}>On the Strategy Call, We'll Cover:</h4>
                <ul className="service-benefits">
                  <li>Your current search &amp; AI visibility, and the biggest gaps</li>
                  <li>Where AEO and GEO could give you an early advantage</li>
                  <li>A realistic roadmap and timeline for growth</li>
                  <li>Whether we're a good fit to work together</li>
                </ul>
              </div>
            </Reveal>

            <Reveal as="div" delay={2}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="cal-section">
        <div className="container container--narrow">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Book a Call</span>
            <h2 id="cal-section">Select a Date to Continue to Booking</h2>
            <p>
              Choose a date below. You\u2019ll be taken to Calendly to pick an exact time — that\u2019s
              where real-time availability is shown.
            </p>
          </Reveal>

          <Reveal as="div">
            <CustomCalendar />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <div className="container container--narrow">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Common Questions</span>
            <h2 id="faq-heading">Frequently Asked Questions</h2>
          </Reveal>
          <FAQAccordion faqs={FAQS_CONTACT} />
        </div>
      </section>
    </>
  );
}
