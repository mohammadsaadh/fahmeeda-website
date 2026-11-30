import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { webPageSchema, breadcrumbSchema, personSchema } from '../data/schema';

export default function Page() {
  const path = "/about";
  const title = "About Fahmeeda Ather | Independent B2B SEO Consultant";
  const description = "Learn how Fahmeeda Ather approaches technical SEO, buyer questions and AI search visibility, from an initial diagnosis through to measurement.";
  return (
    <>
      <SEO {...{ path, title, description }} jsonLd={[{ ...webPageSchema({ path, title, description }), '@type':'ProfilePage', mainEntity:{ '@id':personSchema['@id'] } }, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: "About Fahmeeda", path }]), personSchema]} />
      <section className="editorial-intro"><div className="container">
        <p className="kicker">About Fahmeeda</p><h1>I start with the decision your buyer needs to make.</h1><p className="standfirst">I’m Fahmeeda Ather, an independent search consultant working with B2B, SaaS and service businesses.</p>
        
      </div></section>
      <article className="section container reading"><h2>How I approach an engagement</h2><p>I start with the product or service you want to grow and the people involved in buying it. Then I look at what those people search for, which pages they reach and what they can do next.</p><h2>What your team receives</h2><p>Each recommendation identifies the observed issue, its likely impact, who can implement the change and how to check the result. We agree which changes belong with marketing, development or sales before implementation begins.</p><p><Link to="/case-studies">Read the sample audit</Link> or <a href="https://www.linkedin.com/in/fahmeedarbaz191823">connect with me on LinkedIn</a>.</p></article><div className="section container"><Link className="btn btn--primary" to="/contact">Discuss your website</Link></div>
    </>
  );
}
