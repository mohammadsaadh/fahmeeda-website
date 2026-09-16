export const SERVICES = [
  {
    id: 'seo',
    icon: '🔎',
    shortName: 'SEO',
    name: 'SEO — Search Engine Optimization',
    oneLiner: 'SEO gets you found.',
    problem:
      'Your buyers are searching for solutions like yours on Google — but if your site isn\u2019t structured, fast, and authoritative, competitors show up first.',
    solution:
      'A technical foundation, content strategy, and on-page structure built around how your buyers actually search, not generic keyword volume.',
    value:
      'Consistent, compounding organic visibility that reduces your dependence on paid acquisition over time.',
    process: [
      {
        title: 'Technical Audit',
        text: 'A full crawl of site health — speed, indexation, canonical structure, and Core Web Vitals — to find what\u2019s holding visibility back.',
      },
      {
        title: 'Keyword & Intent Mapping',
        text: 'Identifying the search terms and questions your actual buyers use, mapped against competitive gaps.',
      },
      {
        title: 'Content Architecture',
        text: 'A topic-cluster content roadmap that builds topical authority instead of isolated, one-off pages.',
      },
      {
        title: 'On-Page Optimization',
        text: 'Titles, headings, internal linking, and structured data that make your content easier for search engines to understand.',
      },
      {
        title: 'Authority Building',
        text: 'A sustainable, ethical approach to earning relevant links and citations over time.',
      },
    ],
    included: [
      'Technical SEO audit',
      'Keyword & competitor gap analysis',
      'On-page optimization',
      'Content topic-cluster strategy',
      'Ongoing performance reporting',
    ],
    bestFor:
      'B2B, SaaS, and service businesses that need sustainable organic growth rather than a short-term traffic spike.',
  },
  {
    id: 'aeo',
    icon: '💬',
    shortName: 'AEO',
    name: 'AEO — Answer Engine Optimization',
    oneLiner: 'AEO helps you get answered.',
    problem:
      'More searches now end in a direct answer, featured snippet, or voice response — with no click to your website at all. If your content isn\u2019t structured to be the answer, you\u2019re invisible in that moment.',
    solution:
      'Structuring your content — headings, FAQs, definitions, and schema — so that answer-oriented search experiences can understand and surface it clearly.',
    value:
      'A stronger chance of appearing in the answer itself, not just the results below it, putting your brand in front of buyers earlier in their research.',
    process: [
      {
        title: 'Answer Gap Analysis',
        text: 'Identifying the direct questions your buyers ask that your content doesn\u2019t yet answer clearly.',
      },
      {
        title: 'Structured Content Design',
        text: 'Writing clear, self-contained answers using headings, lists, and definitions that are easy to lift and cite.',
      },
      {
        title: 'Schema & Markup',
        text: 'Implementing structured data (FAQ, HowTo, Article) so machines can parse your content\u2019s structure accurately.',
      },
      {
        title: 'Entity Clarity',
        text: 'Making sure search and answer engines can clearly identify who you are, what you do, and who you serve.',
      },
    ],
    included: [
      'Answer-oriented content audit',
      'FAQ and structured-answer content',
      'Schema markup implementation',
      'Entity and topical clarity review',
    ],
    bestFor:
      'Businesses whose buyers research with specific questions before ever visiting a website.',
  },
  {
    id: 'geo',
    icon: '✨',
    shortName: 'GEO',
    name: 'GEO — Generative Engine Optimization',
    oneLiner: 'GEO helps you get mentioned by AI.',
    problem:
      'Buyers increasingly ask generative AI tools to recommend or explain options before they ever open a search engine. If your brand and expertise aren\u2019t clearly structured and discoverable, you\u2019re left out of that conversation entirely.',
    solution:
      'Strengthening the signals generative AI systems rely on — clear entity information, well-structured content, consistent authority signals, and crawlable, well-organized information architecture.',
    value:
      'A better foundation for your brand to be understood, represented accurately, and considered by generative AI experiences as they answer buyer questions.',
    process: [
      {
        title: 'Entity & Brand Signal Review',
        text: 'Auditing how clearly your brand, expertise, and offerings are represented across your site and the web.',
      },
      {
        title: 'Information Architecture',
        text: 'Organizing content so it\u2019s easy to crawl, parse, and summarize accurately.',
      },
      {
        title: 'Authority & Consistency',
        text: 'Aligning messaging and facts about your business across the properties that matter.',
      },
      {
        title: 'Ongoing Monitoring',
        text: 'Tracking how your brand shows up (or doesn\u2019t) across AI-powered discovery as the landscape evolves.',
      },
    ],
    included: [
      'Entity and authority signal audit',
      'Content and information-architecture recommendations',
      'AI-crawler access review (robots.txt, llms.txt, structured data)',
      'Ongoing monitoring guidance',
    ],
    bestFor:
      'B2B and SaaS brands that want to be considered — not overlooked — as buyers increasingly research through generative AI tools.',
    note:
      'GEO is an emerging discipline. No consultant can guarantee inclusion, citation, or mention in any AI system\u2019s output — the goal is a stronger foundation, not a guaranteed result.',
  },
];

export const getServiceById = (id) => SERVICES.find((s) => s.id === id);
