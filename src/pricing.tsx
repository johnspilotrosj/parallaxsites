import type { ReactNode } from 'react';
import { ADDONS, TIERS, TOP } from './prices';
import { Big, boot, Page } from './base';
import { Browser, Site } from './Sites';

const id = (n: string) => n.toLowerCase().replace(/ /g, '-');
const PAY: [string, ReactNode][] = [
  ['When do I pay?', 'After you approve the finished site, right before it goes live. The mockup is free.'],
  ['Do I have to pay every month?', 'Not for the Website package. Without the plan you pay only for your domain, about $20 a year, and $20 to $50 when you want a change.'],
  ['Do plans renew?', <>Yes. Monthly plans renew every month and the yearly plan every year, at the same price, until you cancel. Cancel anytime, free, through the <a href="#contact">contact form</a>. See <a href="/refunds/">refunds and cancellation</a>.</>],
  ['How do I pay?', <>By card, on our <a href="/pay/">pay page</a>, through Stripe’s secure checkout. We never see or store your card number.</>],
];

boot(
  <Page tone="navy">
    <section className="top-band price-top">
      <div><Big lines={['$950 for', 'a website.']} /><p>One time, and only after you approve it. The monthly plan is optional.</p></div>
      <div className="stack" aria-hidden="true">{(['plumber', 'cafe', 'salon'] as const).map((t) => <div key={t}><Browser url="yourbusiness.com"><Site trade={t} /></Browser></div>)}</div>
    </section>
    <section className="plans" aria-label="Packages">
      {TIERS.map((t) => (
        <article className="plan" id={id(t.name)} key={t.name}>
          <h2>{t.name}</h2><p>{t.who}</p>
          <p className="amt">{t.price}</p><p className="per">{t.per}</p>
          {t.lead && <h3>{t.lead}</h3>}<ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>{t.note && <p className="note">{t.note}</p>}
          <a className="btn" href="#contact">{t.ask ? 'Get started' : 'Get my free mockup'}</a>
        </article>
      ))}
      <article className="plan top" id={id(TOP.name)}>
        <div><h2>{TOP.name}</h2><p>Your whole online presence, run for you. Priced for each business.</p><a className="btn" href="#contact">Inquire</a></div>
        <div><h3>Everything in Website Plus, plus:</h3><ul>{TOP.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
      </article>
    </section>
    <section className="addons">
      <div><h2>Add-ons.</h2><p>Sold to anyone, with or without a package.</p></div>
      {ADDONS.map((a) => <div className="addon" key={a.name}><b>{a.price}</b><h3>{a.name}</h3>{a.note && <p>{a.note}</p>}</div>)}
    </section>
    <section className="pay"><h2>How paying works.</h2><dl>{PAY.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl></section>
  </Page>,
);
