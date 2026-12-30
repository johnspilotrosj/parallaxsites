import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Big, calm } from './base';
import { Browser, domain, Phone, Site, TRADES, type Trade } from './Sites';

export type Pick = { name: string; trade: Trade };

/* The pitch, demonstrated: type a business name, choose a trade, and the example site beside it becomes yours.
   What is typed stays on the page. It only goes anywhere if they send the contact form, which it fills in for them. */
export default function Hero({ pick, set }: { pick: Pick; set: (p: Pick) => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const phone = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : -190]);
  const browser = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : -40]);
  return (
    <section className="hero" ref={ref}>
      <Big lines={['See your website', 'before you pay for it.']} />
      <div className="try">
        <label htmlFor="biz">Type your business name</label>
        <input id="biz" value={pick.name} maxLength={36} placeholder="Your Business" autoComplete="organization" spellCheck={false} onChange={(e) => set({ ...pick, name: e.target.value })} />
        <fieldset><legend>Pick what’s closest</legend>
          {TRADES.map((t) => <label key={t.id}><input type="radio" name="trade" value={t.id} checked={pick.trade === t.id} onChange={() => set({ ...pick, trade: t.id })} /><span>{t.label}</span></label>)}
        </fieldset>
        <a className="btn" href="#contact">Get my free mockup</a>
        <p>This one’s a quick example. Yours gets made from scratch, free, and you pay once you’ve approved the finished site.</p>
      </div>
      <div className="show" aria-hidden="true">
        <motion.div className="show-b" style={{ y: browser }}><div className="rise"><Browser url={domain(pick.name)}><Site {...pick} /></Browser></div></motion.div>
        <motion.div className="show-p" style={{ y: phone }}><div className="rise late"><Phone><Site {...pick} phone /></Phone></div></motion.div>
      </div>
    </section>
  );
}
