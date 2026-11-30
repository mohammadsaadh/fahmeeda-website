import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import ContactForm from '../components/ContactForm';
import { engagements } from '../data/engagements';
import { CALENDLY_URL, CONTACT_EMAIL } from '../data/siteConfig';
import { webPageSchema, breadcrumbSchema } from '../data/schema';
export default function Contact() {
  const [query] = useSearchParams();
  const [service, setService] = useState('');
  useEffect(() => setService(query.get('service') || ''), [query]);
  const topic = engagements.find(item => item.id === service);
  const title = 'Book an SEO Strategy Call | Fahmeeda Ather';
  const description = 'Discuss your B2B website, buyer journey and search priorities with Fahmeeda Ather. Choose a time for a free strategy call or send a project enquiry.';
  const path = '/contact';
  const page = { ...webPageSchema({ path,title,description }), '@type':'ContactPage' };
  return <><SEO {...{ title,description,path }} jsonLd={[page,breadcrumbSchema([{name:'Home',path:'/'},{name:'Contact',path}])]}/>
    <section className="editorial-intro"><div className="container"><p className="kicker">Contact Fahmeeda</p><h1>Let’s talk about your website.</h1><p className="standfirst">Bring the page you want to improve and the business outcome that matters. We’ll discuss the gap, the evidence available and a sensible first scope.</p></div></section>
    <section className="section container scope-layout"><aside className="scope-aside"><h2>Book a strategy call</h2><p>Select a time in Calendly. Available appointments appear in your local time zone.</p><a href={CALENDLY_URL} className="btn btn--primary" data-event="scheduler_open">Choose a time ↗</a><p>Prefer email?<br/><a href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p><Link to="/case-studies">Read a sample audit →</Link></aside><div>{topic && <p className="kicker">Your enquiry · {topic.label}</p>}<ContactForm key={topic?.id} service={topic?.id}/></div></section></>;
}
