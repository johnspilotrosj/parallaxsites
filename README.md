# Parallax Web Design

The site at https://parallaxsites.com. Home, `/pricing/`, `/about/`, `/pay/` (and `/pay/thanks/`), and five legal pages: `/terms/`, `/privacy/`, `/refunds/`, `/accessibility/`, `/copyright/`.

- `src/base.tsx`: names, phones, menu, logo, big headline, contact form, footer
- `src/home.tsx`, `src/Hero.tsx`, `src/How.tsx`: home page
- `src/Sites.tsx`, `src/sites.css`: the example sites (café, plumber, river guide, salon) that take the name a visitor types
- `src/Ridges.tsx`: the mountains above the footer
- `src/prices.ts`: every price
- `src/about.tsx`: bios
- `src/pay.ts`, `src/pay.tsx`, `src/thanks.tsx`: the pay page, its Stripe payment links, and the page Stripe sends people to after they pay. `npm test` checks the links and that the prices match `src/prices.ts`
- `src/legal-text.tsx`: the words of the legal pages, with the rules for changing them at the top
- `src/parallax.css`: colors and layout

Run it on your computer (needs Node 22 or newer):

```
npm install
npm run dev
```

Anything pushed to `main` goes live in a couple of minutes. For bigger changes, use a branch and a pull request.
