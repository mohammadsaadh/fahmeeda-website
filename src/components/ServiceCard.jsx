import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function ServiceCard({ service, delay }) {
  return (
    <Reveal as="article" className="service-card" delay={delay}>
      <div className="service-icon" aria-hidden="true">
        {service.icon}
      </div>
      <h3>{service.name}</h3>
      <p className="service-oneliner">{service.oneLiner}</p>
      <p>{service.solution}</p>
      <ul className="service-benefits">
        {service.included.slice(0, 4).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link to={`/services#${service.id}`} className="read-more">
        Learn More →
      </Link>
    </Reveal>
  );
}
