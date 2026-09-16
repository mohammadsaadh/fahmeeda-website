# Content Notes — Read Before Publishing

During the React migration, several pieces of content from the original
site were **removed rather than carried over**, because they could not be
verified and the project's own instructions were explicit about not
inventing clients, testimonials, statistics, credentials, or results.
This file lists exactly what was removed and what to add back in with
real information.

## Removed (fabricated / unverifiable)

- **Homepage hero stats**: "50+ growing brands", "70k monthly visitors",
  "1,300% growth", "550% lead increase", "92% first-page rankings", "#1
  search ranking" — replaced with a neutral "SEO → AEO → GEO → Pipeline"
  flow graphic that makes no numeric claims.
- **Client logos**: TechFlow, GrowSaaS, Nexora, Launchpad, Elevate Co,
  Bloomify — all fictional placeholder brands. Removed entirely.
- **Testimonials**: quotes attributed to "Marcus Chen," "Sara Patel," and
  "James Liu" with specific fabricated growth numbers. Removed entirely.
- **Case studies**: three detailed case studies (TechFlow Platform,
  Bloomify Store, Nexora Consulting) with invented metrics (320% revenue,
  4x leads, 85% AEO visibility, etc.). The Case Studies page now honestly
  explains the engagement framework instead, and invites real case studies
  to be added.
- **About page biography**: "8 years experience," "Senior SEO Strategist —
  Ignite Digital Agency," "SEO Specialist — Horizon Media," "BA Marketing &
  Communications, University of Manchester," "50+ brands," "14x average
  traffic growth," "4x average lead increase" — none of this could be
  verified as real, so the bio was rewritten around approach and
  philosophy only, with no invented employers, dates, or numbers.
- **Services page result stats**: "14x average traffic increase," "92%
  first-page rankings" boxes — removed from each service detail.
- **Structured data**: removed a fabricated `AggregateRating` (4.9 / 126
  reviews), a fabricated `EmployerAggregateRating` (4.9 / 42 reviews), and
  ten `QAPage` schema blocks with invented upvote counts. Also removed the
  duplicate `NewsArticle` / `Article` / `BlogPosting` / `WebApplication`
  schema blocks, which didn't correspond to real published
  articles/software and were spammy duplication of the same content.
- **Business phone number / postal address** in the old `ProfessionalService`
  schema — kept out because it couldn't be confirmed as current, real
  contact info rather than placeholder data. Add it back into
  `src/data/schema.js` (`professionalServiceSchema`) if accurate.
- **Blog posts**: the original blog listed dated "articles" (e.g. "March 8,
  2025") that all linked back to the blog index itself — no actual article
  content existed. The Blog page now lists these as upcoming topics
  without fabricated publish dates.

## To add before launch

1. **Fahmeeda's real bio** — years of experience, real past roles (if
   any), relevant credentials — in `src/pages/About.jsx`.
2. **Real case studies**, once available, using the
   Situation → Challenge → Approach → Work → Outcome structure already
   built on the Case Studies page.
3. **Real testimonials**, once collected, with permission to use the
   client's name/title.
4. **A real headshot / OG image** — the project only included
   `images/favicon.png`; there's no `fahmeeda-profile.jpg` in the uploaded
   files even though the old `og:image` meta tag referenced one. Add real
   images to `public/images/` and update `DEFAULT_OG_IMAGE` in
   `src/data/siteConfig.js`.
5. **EmailJS credentials** — see `.env.example`. Consider rotating the old
   keys since they were previously hardcoded in a public JS file.
6. **Confirm or correct** the business address/phone if you want it back in
   structured data.
