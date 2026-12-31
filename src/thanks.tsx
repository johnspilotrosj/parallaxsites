/* /pay/thanks/: where Stripe sends people after they pay (each payment link's "After payment" address). */
import { Big, boot, Page } from './base';

const NEXT = [
  'Stripe emails you a receipt and tells us your payment came in.',
  'We email you to confirm it and line up the next step.',
  'On a monthly or yearly plan, Stripe charges the same card each time until you cancel. Cancel anytime, free, through the contact form.',
];

boot(
  <Page tone="navy">
    <section className="top-band"><Big lines={['Thank', 'you.']} /><p>Your payment went through. We’ll be in touch by email.</p></section>
    <section className="thanks">
      <h2>What happens next.</h2>
      <ol>{NEXT.map((t) => <li key={t}>{t}</li>)}</ol>
      <p><a className="btn" href="/">Back to the home page</a> <a className="btn ghost" href="#contact">Ask a question</a></p>
    </section>
  </Page>,
);
