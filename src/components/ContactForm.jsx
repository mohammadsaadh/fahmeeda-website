import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_OPTIONS = [
  { value: '', label: 'Select an option', disabled: true },
  { value: 'seo', label: 'SEO Strategy' },
  { value: 'aeo', label: 'Answer Engine Optimization' },
  { value: 'geo', label: 'Generative Engine Optimization' },
  { value: 'consulting', label: 'Consulting / Advisory' },
  { value: 'other', label: 'Not Sure Yet' },
];

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function ContactForm({ service = "" }) {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const validate = (form) => {
    const nextErrors = {};
    const name = form.contact_name.value.trim();
    const email = form.contact_email.value.trim();
    const message = form.contact_message.value.trim();
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) nextErrors.contact_name = 'Please enter your full name.';
    if (!emailRx.test(email)) nextErrors.contact_email = 'Please enter a valid email address.';
    if (!message) nextErrors.contact_message = 'Please include a brief message.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!validate(form)) return;

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      // Missing configuration — fail loudly in the UI rather than silently
      // pretending the message was sent.
      console.error(
        'EmailJS is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY.'
      );
      setStatus('error');
      return;
    }

    try {
      setStatus('sending');
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
      window.dataLayer?.push({ event: 'enquiry_sent', form_name: 'consulting_enquiry' });
      setStatus('success');
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="contact-success" role="alert">
        <div className="success-icon" aria-hidden="true">
          ✅
        </div>
        <h3>Message Received!</h3>
        <p>Thank you for reaching out. I'll review your message and get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <div className="contact-form-wrap">
      <h3>Send a Message</h3>

      <form ref={formRef} className="contact-form" noValidate onSubmit={handleSubmit}>
        <div className={`form-group${errors.contact_name ? ' error' : ''}`}>
          <label htmlFor="contact_name">Full Name *</label>
          <input
            type="text"
            id="contact_name"
            name="contact_name"
            placeholder="Jane Smith"
            autoComplete="name"
            required
          />
          {errors.contact_name && <span className="form-error-msg">{errors.contact_name}</span>}
        </div>

        <div className={`form-group${errors.contact_email ? ' error' : ''}`}>
          <label htmlFor="contact_email">Work Email *</label>
          <input
            type="email"
            id="contact_email"
            name="contact_email"
            placeholder="jane@company.com"
            autoComplete="email"
            required
          />
          {errors.contact_email && <span className="form-error-msg">{errors.contact_email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="contact_company">Company / Website</label>
          <input
            type="text"
            id="contact_company"
            name="contact_company"
            placeholder="Acme Corp — acmecorp.com"
            autoComplete="organization"
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact_service">What Are You Looking For?</label>
          <select id="contact_service" name="contact_service" defaultValue={service}>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className={`form-group${errors.contact_message ? ' error' : ''}`}>
          <label htmlFor="contact_message">Tell Me About Your Business *</label>
          <textarea
            id="contact_message"
            name="contact_message"
            rows="5"
            placeholder="What's your current organic performance? What are your growth goals? What have you tried so far?"
            required
          />
          {errors.contact_message && <span className="form-error-msg">{errors.contact_message}</span>}
        </div>

        <button type="submit" className="btn btn--primary" style={{ width: '100%' }} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>

        {status === 'error' && (
          <p className="form-error-msg" role="alert" style={{ textAlign: 'center', marginTop: '0.75rem' }}>
            Something went wrong sending your message. Please try again, or email me directly.
          </p>
        )}

        <p style={{ fontSize: '12px', color: 'var(--color-text-light)', textAlign: 'center', marginTop: '.75rem' }}>
          I reply to all messages within 24 hours on working days.
        </p>
      </form>
    </div>
  );
}
