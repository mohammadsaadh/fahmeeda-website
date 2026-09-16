import { useState } from 'react';
import Reveal from './Reveal';

export default function FAQAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-button-${i}`;
        return (
          <Reveal as="div" className="card faq-item" key={faq.q}>
            <h3 className="faq-question">
              <button
                id={buttonId}
                className="faq-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : i)}
              >
                {faq.q}
                <span className="faq-icon" aria-hidden="true">
                  {open ? '−' : '+'}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="faq-answer">
              <p>{faq.a}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
