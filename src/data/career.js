// Career history, shared by the About page and the CV. The employer may be
// named here (career history), and only here. The wording follows the CV
// Nikhil submits with applications, so the site and the PDF say the same
// thing. Each highlight is a short lead and what was done; a lead with an
// href links to the full write-up under /work.
export const roles = [
  {
    period: 'Apr 2023 to present',
    role: 'Marketing & Digital Transformation Lead',
    company: 'Mahindra Emirates Vehicle Armouring',
    location: 'UAE, on-site',
    sector: 'B2G and B2B defence solutions',
    summary: 'Website, search, CRM, analytics and lead generation for long-cycle defence sales in global markets.',
    highlights: [
      { lead: 'Website & Digital Platform Re-architecture', text: 'Led the move from a legacy tech stack to modern infrastructure, owning the roadmap, UX and analytics, and producing AI-generated product visuals in-house to cut agency spend.' },
      { lead: 'Technical & Multilingual SEO', text: 'Led SEO for the multilingual corporate website: robots.txt and sitemaps, unique titles and meta descriptions, hreflang across language versions, per-language index control, and redirects for dead URLs flagged in Google Search Console.' },
      { lead: 'Structured Data & Search-Led Pages', text: 'Added JSON-LD and FAQ schema (removing product schema Google flagged as critical), built search-led country and category pages, improved speed and accessibility, and added Search Console monitoring and SEO regression tests.' },
      { lead: 'Multilingual Digital Product', text: 'Built a React-based digital brochure and vehicle selector serving company profiles in English, French, Arabic and Spanish.' },
      { lead: 'Custom CRM (Product Owner)', href: '/work/crm-product-ownership', text: 'Owned MEVA Connect, a multi-user CRM that replaced sales Excel workbooks and an Access database, with source attribution and live funnel views by role.' },
      { lead: 'Lead Generation Products', href: '/work/b2g-gtm-pipeline', text: 'Built MEVA Console, an AI lead generator (Python, Apify) that sources, validates and AI-qualifies procurement contacts and sends only after human approval (one opportunity from the first 21 emails); Defense Auto, an online heatmap and bid tracker; and Armored Spares, a portal driving spares enquiries.' },
      { lead: 'Global Events & Trade Shows', text: 'Led brand positioning, digital assets and lead capture for defence shows including Eurosatory, ADIPEC, Tulum Air Show and AIDEX.' },
    ],
    tools: ['Google Search Console', 'JSON-LD', 'Python', 'Apify', 'n8n', 'Supabase', 'Power BI'],
  },
  {
    period: 'Jan 2022 to Mar 2023',
    role: 'Digital Marketing Consultant',
    company: 'Coach2Reach Inc.',
    location: 'India, remote',
    sector: 'B2C EdTech',
    summary: 'Acquisition and tracking across Google Ads, analytics and performance reviews.',
    highlights: [
      { lead: 'Paid Acquisition Strategy', text: 'Owned the end-to-end Google Ads strategy across six international markets, managing budget allocation and audience targeting to grow B2C user acquisition and revenue.' },
      { lead: 'Campaign Optimisation', text: 'Improved campaign efficiency through smart bidding and ongoing Quality Score work, lowering acquisition costs and improving ROI across markets.' },
      { lead: 'Analytics, Tracking & Search', text: 'Set up the full conversion tracking stack with Google Analytics and GTM and managed Google Search Console, turning data into performance reports and growth recommendations for leadership.' },
    ],
    tools: ['Google Ads', 'GA4', 'GTM', 'Search Console'],
  },
  {
    period: 'Nov 2020 to Dec 2021',
    role: 'Social Media Strategist',
    company: 'ChalksnSlate Media Pvt. Ltd.',
    location: 'India, hybrid',
    sector: 'B2B media agency startup',
    summary: 'Creative and campaign execution across social channels, assets and reporting cycles.',
    highlights: [
      { lead: 'Cross-Platform Campaigns', text: 'Ran targeted B2B social media campaigns across multiple platforms, growing engagement and client acquisition.' },
      { lead: 'Creative & Content Management', text: 'Managed end-to-end creative production and content standards so every asset supported client campaign goals.' },
      { lead: 'Performance Optimisation', text: 'Analysed campaign results to refine creative and targeting, improving ROI across client accounts.' },
    ],
    tools: ['Meta Ads', 'Adobe Suite', 'Creative strategy'],
  },
  {
    period: 'Oct 2016 to Jul 2020',
    role: 'Senior Digital Marketing Associate',
    company: 'Markon Strategy Consulting Pvt. Ltd.',
    location: 'India, hybrid',
    sector: 'B2B marketing consulting startup',
    summary: 'Websites, UI/UX, campaign execution and marketing automation.',
    highlights: [
      { lead: 'Websites & Landing Pages', text: 'Wireframed and built conversion-focused landing pages and web assets tailored to B2B client funnels.' },
      { lead: 'Marketing Automation', text: 'Set up and managed automated workflows to streamline agency operations and speed up client campaign delivery.' },
      { lead: 'Full-Funnel Campaigns', text: 'Ran full-funnel digital campaigns for client portfolios, building brand awareness and improving lead-to-conversion rates.' },
    ],
    tools: ['HTML/CSS', 'Wireframing', 'Marketing automation'],
  },
];

// The CV's technical skills, grouped as on the submitted CV.
export const skills = [
  { group: 'Search, SEO & Discoverability', items: ['Ahrefs', 'SEMrush', 'Screaming Frog', 'Google Search Console', 'Google Business Profile'] },
  { group: 'Web Platforms, Analytics & UX', items: ['WordPress', 'Shopify', 'HTML/CSS', 'Figma', 'Google Analytics', 'Google Tag Manager', 'Looker Studio', 'MS Clarity (behavioural tracking)'] },
  { group: 'MarTech & CRM', items: ['Salesforce', 'Salesforce Marketing Cloud', 'Zoho CRM & Campaigns', 'Freshsales', 'LeadSquared', 'Mailchimp', 'custom CRM build (Product Owner)', 'email and SMS automation'] },
  { group: 'Data & Automation', items: ['Python', 'API integrations', 'Apify (web scraping)', 'SQL', 'MS Power BI', 'GitHub'] },
  { group: 'AI & Creative', items: ['ChatGPT', 'Claude', 'Midjourney', 'Nano Banana', 'Adobe Creative Suite'] },
  { group: 'Growth & Paid Acquisition', items: ['Google Ads', 'LinkedIn Campaign Manager', 'Meta Ads Manager', 'Campaign Manager 360'] },
];

export const education = {
  degree: 'B.Tech in Computer Science Engineering',
  school: 'Mar Athanasius College of Engineering',
  year: '2016',
  period: 'Sep 2012 to May 2016',
  location: 'Kochi, India',
};
