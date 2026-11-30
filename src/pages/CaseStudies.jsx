import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { webPageSchema, breadcrumbSchema } from '../data/schema';

export default function Page() {
  const path = "/case-studies";
  const title = "Sample Website Conversion Audit | Fahmeeda Ather";
  const description = "Follow a worked example from this consultant website. See how a redundant calendar step was identified and how to measure a simpler booking journey.";
  return (
    <>
      <SEO {...{ path, title, description }} jsonLd={[webPageSchema({ path, title, description }), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: "Sample audit", path }])]} />
      <section className="editorial-intro"><div className="container">
        <p className="kicker">Sample audit</p><h1>One appointment. Two date selections.</h1><p className="standfirst">A worked example from this website shows how to turn an observed problem into a change you can measure.</p>
        
      </div></section>
      <article className="section container reading"><h2>The evidence</h2><p>The original booking page asked visitors to choose a date. Its code opened the same Calendly profile for every choice. The selected date never reached the scheduler, and the first calendar could not show live availability.</p><p><a href="https://github.com/mohammadsaadh/fahmeeda-website/blob/8c65e72cde110a86700d5bec153cb3acaf3159c1/src/components/CustomCalendar.jsx">Inspect the original calendar implementation</a></p><h2>The change</h2><p>Give visitors one scheduling link and let the booking provider show available appointments. Offer email for people who want to explain their project first.</p><h2>What would count as success?</h2><p>Compare confirmed appointments per scheduler click before and after the change, using comparable periods and traffic sources. Track attended calls and qualified enquiries separately. A click alone cannot establish that someone booked.</p><p>Measured outcome: pending. This example documents the diagnosis and proposed evaluation.</p></article><div className="section container"><Link className="btn btn--primary" to="/contact">Discuss your website</Link></div>
    </>
  );
}
