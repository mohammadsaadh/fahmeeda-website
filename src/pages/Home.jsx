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
      <section className="editorial-intro"><div className="container">
        <p className="kicker">Independent search consultant · Fahmeeda Ather</p><h1>Turn buyer searches into better sales conversations.</h1><p className="standfirst">I help B2B and SaaS teams find the gap between a buyer’s first search and their next step on your website.</p>
        <div className="action-row"><Link className="btn btn--primary" to="/contact">Book a strategy call</Link><Link className="text-link" to="/case-studies">Read the sample audit →</Link></div>
      </div></section>
      <section className="section container"><h2>Where are buyers getting stuck?</h2>
        <div className="offer-grid">
          <article><h3>Important pages are hard to find</h3><p>Find crawl, rendering and internal linking issues on the pages your buyers need.</p><Link to="/services#seo">Explore technical SEO →</Link></article>
          <article><h3>Buyers keep asking the same questions</h3><p>Use sales conversations to build pages that explain fit, scope and trade-offs.</p><Link to="/services#aeo">Explore answer-led content →</Link></article>
          <article><h3>AI answers describe you inconsistently</h3><p>Review how your business is described across sources and establish a repeatable monitoring baseline.</p><Link to="/services#geo">Explore AI visibility →</Link></article>
        </div></section>
        <section className="section section--soft"><div className="container reading"><p className="kicker">Sample audit</p><h2>What happens after someone clicks “Book”?</h2><p>A visitor selected a date on this site, then had to select it again in a second calendar. See the evidence, the change and the metric that would show whether it helped.</p><Link className="text-link" to="/case-studies">Read the booking audit →</Link></div></section>
    </>
  );
}
