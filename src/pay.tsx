/* /pay/: where a client pays by card. The links and prices are in pay.ts. */
import { ADDON_LINES, isOn, PACKAGES, PAY_LINKS, payHref, payMode, type Line } from './pay';
import { Big, boot, Page } from './base';

const business = new URLSearchParams(location.search).get('business') ?? '';
const mode = payMode(PAY_LINKS);

function Row({ line, what }: { line: Line; what: string }) {
  const link = PAY_LINKS[line.key];
  return (
    <li className="payrow">
      <p><b>{line.price}</b> <span>{line.per}</span></p>
      {isOn(link) && <a className="btn" href={payHref(link, business)} rel="noopener" aria-label={`${what}: ${line.cta}, ${line.price} ${line.per}`}>{line.cta}</a>}
    </li>
  );
}

boot(
  <Page tone="navy">
    <section className="top-band">
      <Big lines={['Pay', 'here.']} />
      <p>{mode === 'off'
        ? 'Once you’ve approved your finished site, we’ll email you a secure payment link. Nothing is due before then.'
        : 'Pick what we agreed on. You pay by card on Stripe’s secure checkout, so your card number never touches this site.'}</p>
    </section>
    <section className="paygrid" aria-label="What you can pay for">
      {mode === 'test' && <p className="paytest" role="status"><strong>Test mode.</strong> These buttons use Stripe test links, so no real card is charged.</p>}
      {PACKAGES.map((p) => (
        <article className="paycard" key={p.name}>
          <h2>{p.name}</h2><p>{p.note}</p>
          <ul>{p.lines.map((l) => <Row key={l.key} line={l} what={p.name} />)}</ul>
        </article>
      ))}
      <article className="paycard">
        <h2>Add-ons</h2><p>Sold to anyone, with or without a package.</p>
        <ul>{ADDON_LINES.map((l) => <Row key={l.key} line={{ ...l, per: `${l.name}, ${l.per}` }} what={l.name} />)}</ul>
      </article>
      <article className="paycard top">
        <div><h2>Full Presence</h2><p>Priced for each business, so there’s no button here. Once we’ve agreed what yours includes and what it costs, we’ll email you your own payment link.</p></div>
        <a className="btn" href="#contact">Ask about Full Presence</a>
      </article>
    </section>
    <section className="payfine">
      <h2>Good to know.</h2>
      <dl>
        <div><dt>Who you’re paying</dt><dd>Checkout and your card statement say Spilotros Web Design. That’s John’s company, and it takes card payments for Parallax.</dd></div>
        <div><dt>Plans renew</dt><dd>Monthly plans renew every month and the yearly plan every year, at the same price, until you cancel. Cancel anytime, free, through the <a href="#contact">contact form</a>.</dd></div>
        <div><dt>Sales tax</dt><dd>Where sales tax applies, Stripe adds it at checkout and shows it before you pay.</dd></div>
        <div><dt>Refunds</dt><dd>The <a href="/refunds/">refund and cancellation policy</a> says when you get money back. Paying means you agree to our <a href="/terms/">terms</a>.</dd></div>
      </dl>
    </section>
  </Page>,
);
