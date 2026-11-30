import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { webPageSchema, websiteSchema, personSchema } from '../data/schema';

export default function Page() {
  const path = "/";
  const title = "B2B SEO & AI Search Consultant | Fahmeeda Ather";
  const description = "Work with Fahmeeda Ather on technical SEO, buyer-focused content and AI search visibility. Explore a sample audit or book a strategy call for your B2B website.";
  return (
    <>
      <SEO {...{ path, title, description }} jsonLd={[webPageSchema({ path, title, description }), websiteSchema, personSchema]} />
      <section className="editorial-intro opening"><div className="container opening-grid"><div>
        <p className="kicker">Independent search consultant · Fahmeeda Ather</p><h1>Turn buyer searches into better sales conversations.</h1><p className="standfirst">I help B2B and SaaS teams find the gap between a buyer’s first search and their next step on your website.</p>
        <div className="action-row"><Link className="btn btn--primary" to="/contact">Book a strategy call</Link><Link className="text-link" to="/case-studies">Read the sample audit →</Link></div>
      </div><aside className="audit-excerpt"><p className="kicker">From the sample audit</p><h2>One booking.<br/>Two calendars.</h2><dl><div><dt>Observed</dt><dd>The first date picker discarded the visitor’s choice.</dd></div><div><dt>Recommendation</dt><dd>Show live availability at the first scheduling step.</dd></div><div><dt>Measure</dt><dd>Confirmed bookings per scheduler click.</dd></div></dl><Link to="/case-studies">Inspect the evidence ↗</Link></aside></div></section>
      <section className="section container"><h2>Where are buyers getting stuck?</h2>
        <div className="offer-grid">
          <article><h3>Important pages are hard to find</h3><p>Find crawl, rendering and internal linking issues on the pages your buyers need.</p><Link to="/services/technical-seo">Explore technical SEO →</Link></article>
          <article><h3>Buyers keep asking the same questions</h3><p>Use sales conversations to build pages that explain fit, scope and trade-offs.</p><Link to="/services/answer-engine-optimization">Explore answer-led content →</Link></article>
          <article><h3>AI answers describe you inconsistently</h3><p>Review how your business is described across sources and establish a repeatable monitoring baseline.</p><Link to="/services/ai-search-visibility">Explore AI visibility →</Link></article>
        </div></section>
        <section className="section section--soft"><div className="container reading"><h2>Bring one page and one business question.</h2><p>We’ll discuss who the page is meant to reach, what you want them to do, and where the evidence suggests starting.</p><Link className="btn btn--primary" to="/contact">Discuss your website</Link></div></section>
    </>
  );
}
