/* Every package and add-on price on the site. */
export const TIERS = [
  {
    name: 'Get Found', who: 'No website needed', price: '$250', per: 'setup, then $50 a month', ask: 'Get Found', about: 'Get Found',
    note: '',
    lead: '', items: ['Google Business Profile set up or cleaned up', 'Review QR card and link', 'Professional email at your business name'],
  },
  {
    name: 'Website', who: 'Where most businesses start', price: '$950', per: 'one time, plus $100 a month or $1,000 a year', ask: '', about: '',
    note: 'Paid only after you approve the finished site. The monthly plan is optional.',
    lead: '', items: ['Your site, built and live', 'Hosting', 'Your Google Business Profile kept current'],
  },
  {
    name: 'Website Plus', who: 'For more calls from your site', price: '$1,550', per: 'one time, plus $200 a month', ask: 'Website Plus', about: 'Website Plus',
    note: 'Paid only after you approve the finished site.',
    lead: 'Everything in Website, plus:', items: ['Review QR card and link', 'Professional email', 'Booking or quote form', 'Monthly local search report'],
  },
];

export const TOP = {
  name: 'Full Presence', ask: 'Full Presence', about: 'Full Presence',
  items: [
    'A full photo and video day at your business to start',
    '8+ reels a month, shot, edited and posted',
    'Carousels and photo posts between reels',
    'Posting on Instagram, Facebook and your Google profile',
    'Captions, hashtags and covers written for you',
    'Comments and messages answered',
    "A monthly report on what's working",
  ],
};

export const ADDONS = [
  { name: 'Site audit', price: '$99', note: 'Credited toward a build if you buy one.' },
  { name: 'Care for a site you already have', price: '$75 a month', note: 'Hosting, fixes and updates.' },
  { name: 'Photo and video day', price: '$300', note: 'One time.' },
  { name: 'Missed-call text-back', price: '$75 a month', note: "A text goes to the caller when you can't pick up." },
  { name: 'Google Ads management', price: '$250 a month', note: 'Plus your ad spend.' },
  { name: 'Branding refresh', price: '$300', note: 'Logo, cards and signage design.' },
  { name: 'Extra reels', price: '$100 each', note: '' },
];
