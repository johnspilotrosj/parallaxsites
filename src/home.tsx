import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { boot, Page, PEOPLE } from './base';
import Hero, { type Pick } from './Hero';
import How from './How';
import { domain, Phone, Site } from './Sites';

/* Four full-width sheets. Each one sticks, and the next slides over it: the logo, at the size of the page. */
function Sheets({ pick }: { pick: Pick }) {
  const url = domain(pick.name);
  return (
    <div className="sheets" id="yours">
      <section className="sheet s-cream">
        <p className="url" style={{ fontSize: `min(${(200 / url.length).toFixed(2)}cqw, 16cqw)` }} aria-hidden="true">{url}</p>
        <div><h2>Your domain. Your name on it.</h2><p>It’s registered to you, not us. If you ever leave, the site and the address go with you.</p></div>
      </section>
      <section className="sheet s-coral"><h2 className="shout">No <span>long-term</span> contract.</h2><p>Stay because it’s working, or don’t.</p></section>
      <section className="sheet s-white">
        <div className="chat" aria-hidden="true"><span>We’re closed Monday.</span><span>Done. It’s on the site.</span></div>
        <div><h2>Something changed? Just tell us.</h2><p>Updates are usually done the same or next business day.</p></div>
      </section>
      <section className="sheet s-navy">
        <div><h2>Phones come first.</h2><p>Most people will find you on one, so that’s where we start.</p></div>
        <div className="phones" aria-hidden="true">{(['plumber', 'cafe', 'rafting'] as const).map((t) => <Phone key={t}><Site trade={t} name={pick.name} phone /></Phone>)}</div>
      </section>
    </div>
  );
}

const Us = () => (
  <section className="us" id="us">
    <div><h2>Two people. No call center.</h2><p>One of us designs your site, builds it and picks up when you call.</p><a className="btn" href="/about/">More about us</a></div>
    {PEOPLE.map((p) => (
      <figure key={p.name}><div className="photo"><img src={p.photo} alt={p.name} width="480" height="600" loading="lazy" /></div>
        <figcaption><b>{p.name}</b><a href={`tel:${p.tel}`}>{p.phone}</a></figcaption></figure>
    ))}
  </section>
);

const FAQ = [
  ['Do I pay anything up front?', 'No. The mockup is free, and nothing is due until you’ve approved the finished site.'],
  ['What if I don’t like the mockup?', 'Tell us what to change and we’ll change it. If it still isn’t for you, you walk away and owe nothing.'],
  ['What do you need from me to start?', 'Your business name and your current website, if you have one. We build the mockup from what’s already public: your hours, services and photos.'],
  ['I already have a website. Can you replace it?', 'Yes. You keep your domain, so your web address stays the same. The new site takes the old one’s place once you’ve approved it.'],
  ['Will my site show up on Google?', 'Every site comes with the basics Google looks for: clear page titles, your business details, and pages that work well on phones. We don’t promise a ranking, because no one honestly can.'],
];
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="questions">
      <h2>Good questions.</h2>
      <div>
        {FAQ.map(([q, a], i) => (
          <div className="qa" key={q} data-open={open === i || undefined}>
            <h3><button aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<motion.span aria-hidden="true" animate={{ rotate: open === i ? 45 : 0 }}>+</motion.span></button></h3>
            <AnimatePresence initial={false}>{open === i && <motion.div id={`a${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}><p>{a}</p></motion.div>}</AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

function Home() {
  const [pick, set] = useState<Pick>({ name: '', trade: 'cafe' });
  return <Page tone="coral" business={pick.name}><Hero pick={pick} set={set} /><How pick={pick} /><Sheets pick={pick} /><Us /><Faq /></Page>;
}
boot(<Home />);
