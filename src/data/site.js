// One name, one title, used everywhere: page titles, the hero, the footer,
// structured data and the CV. Change it here only.
export const person = {
  name: 'Nikhil Raj PK',
  title: 'Digital Platforms & Discoverability',
  summary:
    'Ten years of digital marketing on a computer science degree. I lead websites, search, CRM and analytics, and build the AI and automation that run behind them.',
};

// How the CV introduces him: the headline and profile from the CV he
// submits with applications, so /cv and that PDF match.
export const cvIntro = {
  headline: person.title,
  focus: ['SEO', 'MarTech & CRM', 'Analytics', 'AI & Automation'],
  kicker: 'Digital Platforms · Search & Discoverability · MarTech',
  // The profile, one paragraph per sentence: who, what he leads, AI.
  summary: [
    'Digital platforms and MarTech professional with 10 years across website management, search, CRM and performance marketing in the UAE and international markets.',
    'I lead website re-platforming, UX and conversion optimisation, technical SEO, structured data and hreflang for multilingual sites (Ahrefs, SEMrush, Screaming Frog, Search Console), analytics and tracking (Google Analytics, GTM, Power BI), and custom CRM builds as Product Owner.',
    'Hands-on with AI and automation, from Python and API data workflows to AI-generated content, with a strong interest in how AI-powered search is changing the way people discover brands and destinations.',
  ],
};

// The downloadable CV, rendered from /profile by `npm run cv:pdf` into
// private/ and served only through the download form (/api/profile-pdf).
export const cvPdf = `${person.name.replace(/\s+/g, '-')}-CV.pdf`;

export const nav = [
  { name: 'Work', href: '/work', note: 'Production systems, kept factual' },
  { name: 'Systems', href: '/systems', note: 'How the handoffs fit together' },
  { name: 'Lab', href: '/lab', note: 'Production patterns, rebuilt in the open' },
  { name: 'Interface', href: '/interface', note: 'Visual trust, engineered for action' },
  { name: 'About', href: '/about', note: 'A marketing path with a technical base' },
  { name: 'Profile', href: '/profile', note: 'The CV, two pages' },
];

export const contact = {
  email: 'nrajpk@outlook.com',
  linkedin: 'https://www.linkedin.com/in/nrajpk',
  location: 'United Arab Emirates',
};

export const skins = [
  { id: 'paper', name: 'Paper', swatch: '#F9F8F6' },
  { id: 'ink', name: 'Ink', swatch: '#141210' },
  { id: 'blueprint', name: 'Blueprint', swatch: '#0B2545' },
];

// The last substantive update, used as dateModified in the structured data.
export const updated = { iso: '2026-11-30', label: 'November 2026' };
