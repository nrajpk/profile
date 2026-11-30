// One name, one title, used everywhere: page titles, the hero, the footer,
// structured data and the CV. Change it here only.
export const person = {
  name: 'Nikhil Raj PK',
  title: 'Growth Engineer',
  summary:
    'Ten years of marketing on a computer science degree, now building the systems growth runs on: pipelines, CRM logic, qualification and reporting that hold up in production.',
};

// The downloadable CV, rendered from /cv by `npm run cv:pdf`.
export const cvPdf = `${person.name.replace(/\s+/g, '-')}-CV.pdf`;

export const nav = [
  { name: 'Work', href: '/work', note: 'Production systems, kept factual' },
  { name: 'Systems', href: '/systems', note: 'How the handoffs fit together' },
  { name: 'Lab', href: '/lab', note: 'Production patterns, rebuilt in the open' },
  { name: 'Interface', href: '/interface', note: 'Visual trust, engineered for action' },
  { name: 'About', href: '/about', note: 'A marketing path with a technical base' },
  { name: 'CV', href: '/cv', note: 'One page, printable' },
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
