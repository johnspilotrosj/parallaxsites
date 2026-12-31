/* Stripe Payment Links for /pay/: the one place payments are switched on.

   Each link was made in the Stripe dashboard (Payment Links) and pasted here. They live in John's Stripe account,
   "spilotros web design", as products named "Parallax: …", and each one sends the customer to /pay/thanks/ after paying.
   A blank link shows no button. A link that starts https://buy.stripe.com/test_ is a Stripe test link: no card is charged.

   Changing a price: make a new link in Stripe at the new price, paste it here, and change the same number in prices.ts.
   `npm test` fails if a link is not a real Stripe payment link or a price here is not the one in prices.ts. */
export const PAY_LINKS = {
  foundSetup: 'https://buy.stripe.com/00w6ozcLn3gC7YHapaco00b',   // Get Found: $250 setup, one time
  foundMonthly: 'https://buy.stripe.com/5kQ28jcLnaJ45Qz68Uco00c', // Get Found: $50 a month
  build: 'https://buy.stripe.com/8x27sDdPr04q1AjfJuco008',        // Website: $950 one time
  monthly: 'https://buy.stripe.com/5kQ9ALfXzcRc0wf0OAco009',      // Website plan: $100 a month
  yearly: 'https://buy.stripe.com/bJe28jcLng3o3Ircxico00a',       // Website plan: $1,000 a year
  plusBuild: 'https://buy.stripe.com/28EcMX7r3aJ46UD9l6co00e',    // Website Plus: $1,550 one time
  plusMonthly: 'https://buy.stripe.com/dRm28j3aN2cygvd54Qco00d',  // Website Plus plan: $200 a month
  audit: 'https://buy.stripe.com/bJe28j9zbaJ4ceXeFqco00f',        // Site audit: $99 one time
  ads: 'https://buy.stripe.com/dRmeV5aDfeZkgvdbteco00g',          // Google Ads management: $250 a month
};

export type PayKey = keyof typeof PAY_LINKS;
export type Line = { key: PayKey; price: string; per: string; cta: string };

/* One card per package, in the order and at the prices of prices.ts. Full Presence is priced for each business,
   so it has no link: that client gets their own by email. */
export const PACKAGES: { name: string; note: string; lines: Line[] }[] = [
  {
    name: 'Get Found', note: 'No website needed. The setup comes first, then the monthly plan.',
    lines: [
      { key: 'foundSetup', price: '$250', per: 'setup, one time', cta: 'Pay $250' },
      { key: 'foundMonthly', price: '$50', per: 'a month', cta: 'Start the plan' },
    ],
  },
  {
    name: 'Website', note: 'The build is due once you’ve approved your finished site, before it goes live. The plan is optional: pick monthly or yearly.',
    lines: [
      { key: 'build', price: '$950', per: 'one time', cta: 'Pay $950' },
      { key: 'monthly', price: '$100', per: 'a month', cta: 'Start the plan' },
      { key: 'yearly', price: '$1,000', per: 'a year', cta: 'Pay for a year' },
    ],
  },
  {
    name: 'Website Plus', note: 'The build is due once you’ve approved your finished site, before it goes live. Then the Website Plus plan.',
    lines: [
      { key: 'plusBuild', price: '$1,550', per: 'one time', cta: 'Pay $1,550' },
      { key: 'plusMonthly', price: '$200', per: 'a month', cta: 'Start the plan' },
    ],
  },
];

export const ADDON_LINES: (Line & { name: string })[] = [
  { name: 'Site audit', key: 'audit', price: '$99', per: 'one time', cta: 'Pay $99' },
  { name: 'Google Ads management', key: 'ads', price: '$250', per: 'a month, plus ad spend', cta: 'Start the plan' },
];

export type LinkState = 'none' | 'live' | 'test' | 'invalid';

/* What a customer-facing Payment Link looks like (not a dashboard page, not a look-alike host). */
const STRIPE_LINK = /^https:\/\/(?:buy|donate|book)\.stripe\.com\/([A-Za-z0-9_]+)(?:\?[^#\s]*)?$/;

export function linkState(url: string): LinkState {
  const u = url.trim();
  if (!u) return 'none';
  const m = STRIPE_LINK.exec(u);
  if (!m) return 'invalid';
  return m[1].startsWith('test_') ? 'test' : 'live';
}

/** A button shows only for a real Stripe link (live or test), never for a blank or mistyped one. */
export const isOn = (url: string) => linkState(url) === 'live' || linkState(url) === 'test';

/** The address a pay button opens. Send a client to /pay/?business=their-name and Stripe files the payment under
    that name (client_reference_id: letters, digits, dashes and underscores only, up to 200). */
export function payHref(url: string, business = ''): string {
  const u = url.trim();
  if (!u) return '';
  const ref = business.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 200);
  if (!ref) return u;
  return `${u}${u.includes('?') ? '&' : '?'}client_reference_id=${ref}`;
}

/** off = no working link yet; test = at least one Stripe test link; live = real payments. */
export function payMode(links: Record<string, string>): 'off' | 'test' | 'live' {
  const states = Object.values(links).map(linkState);
  if (states.includes('test')) return 'test';
  return states.includes('live') ? 'live' : 'off';
}
