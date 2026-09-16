import { SITE_URL, SOCIAL_LINKS } from './siteConfig';

// Only genuinely-supported claims live here. No ratings, review counts,
// award claims, or fabricated metrics are included in any schema block.

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Fahmeeda Ather',
  url: SITE_URL,
  image: `${SITE_URL}/images/favicon.png`,
  jobTitle: 'SEO, AEO & GEO Consultant',
  description:
    'Fahmeeda Ather is an SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) consultant helping B2B, SaaS, and service businesses turn search and AI visibility into qualified pipeline.',
  sameAs: Object.values(SOCIAL_LINKS),
  knowsAbout: [
    'Search Engine Optimization',
    'Answer Engine Optimization',
    'Generative Engine Optimization',
    'Technical SEO',
    'Content Strategy',
  ],
};

export const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#professional-service`,
  name: 'Fahmeeda Ather — SEO, AEO & GEO Consulting',
  url: SITE_URL,
  image: `${SITE_URL}/images/favicon.png`,
  priceRange: '$$',
  description:
    'SEO, AEO, and GEO consulting for B2B, SaaS, and service businesses that want stronger visibility across Google and AI-powered discovery.',
  areaServed: 'Worldwide',
  knowsAbout: [
    'Search Engine Optimization',
    'Answer Engine Optimization',
    'Generative Engine Optimization',
  ],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'Fahmeeda Ather',
  publisher: { '@id': `${SITE_URL}/#person` },
  inLanguage: 'en',
};

export function webPageSchema({ path, title, description }) {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    inLanguage: 'en',
  };
}

export function breadcrumbSchema(items) {
  // items: [{ name, path }]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function faqPageSchema(faqs) {
  // Only ever pass FAQs that are actually rendered/visible on the page.
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}
