import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { engagements } from '../data/engagements';
import { SITE_URL } from '../data/siteConfig';
import { webPageSchema, breadcrumbSchema, personSchema } from '../data/schema';
import NotFound from './NotFound';

export default function Services() {
  const { slug } = useParams();
  const item = engagements.find(service => service.slug === slug);
  if (slug && !item) return <NotFound />;
  const path = item ? '/services/' + item.slug : '/services';
  const title = item?.title || 'SEO, AEO & AI Visibility Consulting Services | Fahmeeda Ather';
  const description = item?.description || 'Compare three consulting engagements for B2B teams. Explore the inputs, deliverables and measurement plan for technical SEO, answer-led content and AI visibility.';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }];
  if (item) crumbs.push({ name: item.label, path });
  const schemas = [webPageSchema({ path, title, description }), breadcrumbSchema(crumbs)];
  if (item) schemas.push(personSchema, { '@context':'https://schema.org', '@type':'Service', '@id':SITE_URL + path + '#service', url:SITE_URL + path, name:item.label, serviceType:item.label, description:item.description, provider:{ '@id':personSchema['@id'] } });
  return <><SEO {...{path, title, description}} jsonLd={schemas}/>
    <section className="editorial-intro"><div className="container">
      <p className="kicker">{item ? <Link to="/services">Consulting services / {item.label}</Link> : 'Consulting services'}</p>
      <h1>{item?.headline || 'Choose the problem you need to solve.'}</h1>
      <p className="standfirst">{item?.fit || 'Start with the business decision. Each engagement defines the evidence to gather, what your team receives and how to judge the work.'}</p>
    </div></section>
    {item ? <div className="container scope-layout section"><aside className="scope-aside"><h2>{item.label}</h2><p>Discuss your goals and confirm scope on a free strategy call.</p><Link to={'/contact?service=' + item.id} className="btn btn--primary">Discuss this engagement</Link></aside>
      <dl className="scope-list">{[['What to bring',item.evidence],['What I review',item.work],['What you receive',item.deliverable],['How to measure it',item.measure]].map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></div>
    : <div className="section container practice-list">{engagements.map(service=><article key={service.slug} id={service.id}><h2><Link to={'/services/'+service.slug}>{service.label}</Link></h2><p>{service.fit}</p><Link className="text-link" to={'/services/'+service.slug}>See scope and deliverables →</Link></article>)}</div>}
    <div className="sample-band"><div className="container"><h2>See the approach in practice.</h2><Link to="/case-studies">Read the booking-flow audit →</Link></div></div>
  </>;
}
