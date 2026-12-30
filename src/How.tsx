import { useEffect, useRef, useState } from 'react';
import { Browser, domain, Site } from './Sites';
import type { Pick } from './Hero';

/* Four steps down the left. The site on the right stays put and changes as each step passes the middle of the screen
   (lower down on phones, where the site is pinned across the top). */
const STEPS = [
  { t: 'We build it first.', b: 'A working version of your site, made from your real hours, services and photos.', paid: '$0' },
  { t: 'You change anything.', b: 'Colors, wording, photos, pages. We go back and forth until it feels like yours.', paid: '$0' },
  { t: 'You approve it, then pay.', b: '$950, one time, and only after you’ve said the finished site is right.', paid: '$950' },
  { t: 'It goes live.', b: 'On your own domain, in your name, with no long-term contract.', paid: '$950' },
];

export default function How({ pick }: { pick: Pick }) {
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const watch = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: innerWidth > 820 ? '-50% 0px -50% 0px' : '-74% 0px -26% 0px' });
    [...list.current!.children].forEach((li) => watch.observe(li));
    return () => watch.disconnect();
  }, []);
  return (
    <section className="how" id="how">
      <h2>Here’s how it goes.</h2>
      <div className="how-in">
        <ol ref={list}>{STEPS.map((s, i) => (
          <li key={s.t} data-i={i} data-on={step === i || undefined}><h3>{s.t}</h3><p>{s.b}</p></li>
        ))}</ol>
        <div className="how-side" aria-hidden="true">
          <div className="how-pin">
            <Browser url={step === 3 ? domain(pick.name) : 'your free mockup'} tag={step === 3 ? 'Live' : undefined}>
              <Site {...pick} alt={step > 0} />
              {step === 1 && <div className="ask">Can we try another color?</div>}
              {step === 2 && <div className="stamp">Approved</div>}
            </Browser>
            <p className="paid">You’ve paid <b key={STEPS[step].paid}>{STEPS[step].paid}</b></p>
          </div>
        </div>
      </div>
    </section>
  );
}
