import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { webPageSchema, breadcrumbSchema } from '../data/schema';

export default function Page() {
  const path = "/blog";
  const title = "B2B SEO Field Notes & Measurement Guides | Fahmeeda Ather";
  const description = "Practical guidance for B2B teams on diagnosing low enquiry rates, reviewing JavaScript rendering and measuring AI search visibility with clear limits.";
  return (
    <>
      <SEO {...{ path, title, description }} jsonLd={[{ ...webPageSchema({ path, title, description }), '@type':'CollectionPage' }, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: "Field notes", path }])]} />
      <section className="editorial-intro"><div className="container">
        <p className="kicker">Field notes</p><h1>Field notes for teams that rely on search.</h1><p className="standfirst">Three checks to use when reviewing search performance with your marketing and development teams.</p>
        
      </div></section>
      <div className="section container reading"><article><h2>Traffic is rising. Where are the enquiries?</h2><p>Start with the landing pages responsible for the increase. Group them by buyer intent, then compare enquiries from each group. A glossary attracting new readers has a different job from a service page used to shortlist a supplier.</p><p>For the service pages, follow the journey from first click through to confirmation. Compare form starts, successful submissions and sales-qualified conversations.</p></article><article><h2>Can a crawler read the offer?</h2><p>Compare the original HTML with the rendered page. Look for the main heading, offer, price or scope where applicable, and a working contact link. Use Search Console URL Inspection to see what Google retrieved.</p></article><article><h2>How should we report AI mentions?</h2><p>Record the exact question, date, platform, cited sources and response. Repeat a fixed set of buyer questions over time. Treat the results as a sample and compare them with referral traffic and what enquirers say about discovering you.</p></article><Link className="text-link" to="/case-studies">See a worked example →</Link></div>
    </>
  );
}
