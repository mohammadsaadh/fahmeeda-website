# Fahmeeda Ather — Website (React / Vite)

React migration of the original static HTML/CSS/JS site, rebuilt around a
clearer SEO + AEO + GEO positioning for B2B, SaaS, and service businesses.

**Read `CONTENT-NOTES.md` before publishing** — it lists every piece of
fabricated content (fake testimonials, client logos, case-study metrics,
biography details, and spammy schema) that was intentionally removed
during migration, and what real content should replace it.

## Installation

```bash
npm install
```

Copy `.env.example` to `.env` and fill in real EmailJS credentials (see
that file for details):

```bash
cp .env.example .env
```

## Development

```bash
npm run dev
```

## Production build

```bash
npm run build
npm run preview   # serve the production build locally to sanity-check it
```

> This project was written in a sandboxed environment with no network
> access, so `npm install` / `npm run build` could not be executed here.
> The JSX/JS was syntax-checked with the TypeScript compiler in
> allow-JS mode (zero errors across all files) and the CSS was verified
> for balanced braces, but **you should run the commands above yourself
> before deploying** and fix anything a real `npm run build` surfaces
> (e.g. a dependency version mismatch).

## Deployment: client-side routing

This is a single-page app using React Router. Your host needs to serve
`index.html` for any unknown path so deep links like `/services` or
`/contact` work on refresh:

- **Netlify**: `public/_redirects` is already included (`/* /index.html 200`).
- **Vercel**: add a `vercel.json` with a rewrite from `/(.*)` to `/index.html`.
- **Nginx**: `try_files $uri /index.html;`
- **Apache**: an `.htaccess` rewrite to `index.html`.

## Environment variables

| Variable | Purpose |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID for the contact form |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |

## Project structure

```
public/
  robots.txt        # allows crawling, points to sitemap.xml
  sitemap.xml        # all canonical routes
  llms.txt           # plain-language overview for AI/LLM crawlers
  _redirects         # Netlify SPA fallback
  images/favicon.png
src/
  main.jsx            # app entry (Router + HelmetProvider)
  App.jsx              # route definitions
  index.css            # design system, ported from the original stylesheet
                        # plus additions for the calendar/FAQ/hero-flow
  components/
    SEO.jsx             # per-page <title>/meta/canonical/OG/Twitter/JSON-LD
    Header.jsx           # logo-as-home, desktop nav, accessible mobile menu
    Footer.jsx
    CustomCalendar.jsx   # date picker -> opens Calendly externally
    ContactForm.jsx      # EmailJS integration, validation, states
    CTASection.jsx
    ServiceCard.jsx
    FAQAccordion.jsx
    Reveal.jsx            # scroll-reveal animation (IntersectionObserver)
    ScrollToTop.jsx        # resets scroll / handles #hash on route change
  data/
    siteConfig.js, nav.js, services.js, faqs.js, blogTopics.js, schema.js
  pages/
    Home.jsx, About.jsx, Services.jsx, CaseStudies.jsx, Blog.jsx,
    Contact.jsx, NotFound.jsx
```

## Calendar & Calendly

The Contact page uses a fully custom `CustomCalendar` component — **Calendly
is never embedded**. It shows a normal month grid (past dates disabled,
weekends visually muted but still selectable, no fabricated "available
slots" or fake capacity). Selecting a date opens
`https://calendly.com/fahmeedather12` in a new tab
(`window.open(url, '_blank', 'noopener,noreferrer')`), where Calendly
handles real-time availability and the actual booking.
