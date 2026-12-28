# Parallax Web Design

The site at https://parallaxsites.com. Home, `/pricing/`, `/about/`, and five legal pages: `/terms/`, `/privacy/`, `/refunds/`, `/accessibility/`, `/copyright/`.

- `src/base.tsx`: names, phones, menu, logo, contact form, footer
- `src/home.tsx`, `src/Hero.tsx`, `src/BuildScene.tsx`: home page
- `src/prices.ts`: every price
- `src/about.tsx`: bios
- `src/legal-text.tsx`: the words of the legal pages, with the rules for changing them at the top
- `src/parallax.css`: colors and layout

Run it on your computer (needs Node 22 or newer):

```
npm install
npm run dev
```

Anything pushed to `main` goes live in a couple of minutes. For bigger changes, use a branch and a pull request.
