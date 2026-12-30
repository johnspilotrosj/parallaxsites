/* Shared by every page: boot, smooth scroll, animated logo, nav, big headline, contact, footer.
   Tools: Lenis = scrolling, anime.js = logo, Motion = menus and scroll depth. */
import { StrictMode, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { createAnimatable, createTimeline, stagger } from 'animejs';
import Lenis from 'lenis';
import '@fontsource-variable/archivo/standard.css';
import './parallax.css';
import Ridges from './Ridges';

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const PEOPLE = [
  { name: 'John Spilotros', first: 'John', photo: '/img/john.jpg', phone: '(208) 329-6798', tel: '+12083296798' },
  { name: 'Ethan Gardner', first: 'Ethan', photo: '/img/ethan.jpg', phone: '(208) 315-1420', tel: '+12083151420' },
];
const HOME = '/';
const LINKS = [
  { label: 'Home', href: HOME },
  { label: 'How it works', href: `${HOME}#how` },
  { label: 'Pricing', href: `${HOME}pricing/` },
  { label: 'About', href: `${HOME}about/` },
];

const LEGAL = [['Terms', '/terms/'], ['Privacy', '/privacy/'], ['Refunds', '/refunds/'], ['Accessibility', '/accessibility/'], ['Copyright', '/copyright/']];

export function boot(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(<StrictMode><MotionConfig reducedMotion="user">{page}</MotionConfig></StrictMode>);
}

/* The mark is three stacked sheets at three depths. They slide in at different speeds, and after that they keep
   shifting with the pointer, near ones more than far ones: that is parallax. */
const DEPTH = [0.6, 1.8, 3.2];
const mark = (el: HTMLElement) => [...el.querySelectorAll<SVGElement>('.lg-d')];
const letters = (el: HTMLElement) => el.querySelectorAll<HTMLElement>('.lg-l');
const assemble = (el: HTMLElement) => {
  const tl = createTimeline({ defaults: { ease: 'outExpo' } });
  mark(el).forEach((d, i) => tl.add(d, { translateX: [[-50, 60, 0][i], 0], translateY: [[0, 0, -46][i], 0], opacity: [0, 1], duration: [1000, 1100, 1200][i] }, i * 110));
  return tl.add(letters(el), { translateY: ['115%', '0%'], duration: 750, delay: stagger(38) }, 420);
};

export function Logo({ big = false }: { big?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = root.current!;
    if (calm) return;
    let played = false;
    const watch = new IntersectionObserver(([e]) => { if (e.isIntersecting && !played) { played = true; watch.disconnect(); assemble(el); } }, { threshold: 0.3 });
    watch.observe(el);
    const near = [...el.querySelectorAll<SVGElement>('.lg-near')].map((g) => createAnimatable(g, { x: 500, ease: 'out(3)' }));
    const look = (e: PointerEvent) => near.forEach((g, i) => g.x((e.clientX / innerWidth - 0.5) * 2 * DEPTH[i]));
    addEventListener('pointermove', look, { passive: true });
    return () => { watch.disconnect(); removeEventListener('pointermove', look); };
  }, []);
  return (
    <span ref={root} className={big ? 'logo logo-big' : 'logo'} aria-hidden="true">
      <svg viewBox="0 0 46 44">
        <g className="lg-near"><path className="lg-d" d="M4 29.500 23 39.500 42 29.500" /></g>
        <g className="lg-near"><path className="lg-d" d="M4 20.500 23 30.500 42 20.500" /></g>
        <g className="lg-near"><path className="lg-d lg-top" d="M23 3.500 42 13 23 22.500 4 13z" /></g>
      </svg>
      <span className="lg-word">{'PARALLAX'.split('').map((c, i) => <span className="lg-m" key={i}><span className="lg-l">{c}</span></span>)}</span>
    </span>
  );
}

/* The bar sits on the page at the top, gets out of the way while you read down, and comes back when you scroll up. */
function Nav() {
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState<'top' | 'away' | 'back'>('top');
  const here = location.pathname;
  useEffect(() => {
    let last = scrollY;
    const see = () => {
      const y = scrollY;
      if (y < 90) setBar((b) => (b === 'back' && y > 4 ? b : 'top'));
      else if (Math.abs(y - last) > 6) setBar(y > last ? 'away' : 'back');
      else return;
      last = y;
    };
    see();
    addEventListener('scroll', see, { passive: true });
    return () => removeEventListener('scroll', see);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);
  return (
    <header className="nav" data-bar={open ? 'back' : bar}>
      <a href={HOME} aria-label="Parallax Web Design, home"><Logo /></a>
      <nav aria-label="Main">{LINKS.map((l) => <a key={l.href} href={l.href} aria-current={here === l.href ? 'page' : undefined}>{l.label}</a>)}</nav>
      <a className="btn" href="#contact" onClick={() => setOpen(false)}>Free mockup</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" className="menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
            {LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** The page headline: one string per line, and the lines rise in turn. */
export function Big({ lines }: { lines: string[] }) {
  return <h1 className="big">{lines.map((l, i) => <span className="ln" key={l}><span style={{ animationDelay: `${i * 90}ms` }}>{l}</span>{' '}</span>)}</h1>;
}

/* Every message goes to each form listed here. First: John's Formspree form.
   Add Ethan's own form address as the second line. It counts as sent if at least one of them took it. */
const ENDPOINTS = ['https://formspree.io/f/mvzjjkjb'];
const STATUS = { idle: 'No cost and no obligation.', sending: 'Sending…', sent: 'Thanks, got it. We’ll get back to you by email soon.', error: 'That didn’t send. Please try again, or call or text us.' };
function Contact({ business }: { business: string }) {
  const [typed, setTyped] = useState<string | null>(null); // null until they edit the field here: it follows the name typed in the hero
  const name = business.trim();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    const form = e.currentTarget;
    setState('sending');
    try {
      const body = new FormData(form);
      await Promise.any(ENDPOINTS.map(async (url) => {
        const res = await fetch(url, { method: 'POST', body, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
      }));
      form.reset();
      setTyped('');
      setState('sent');
    } catch { setState('error'); }
  };
  return (
    <section className="contact" id="contact">
      <div>
        <h2>{name ? `Let’s build ${name}.` : 'Want to see yours?'}</h2>
        <p>Tell us about your business and we’ll build a mockup you can click through, free.</p>
        <ul className="reach">{PEOPLE.map((p) => <li key={p.name}><img src={p.photo} alt="" width="56" height="56" loading="lazy" /><span>{p.name}<a href={`tel:${p.tel}`}>{p.phone}</a></span></li>)}</ul>
      </div>
      <form action={ENDPOINTS[0]} method="POST" onSubmit={submit}>
        <input type="hidden" name="_subject" value="Parallax website inquiry" />
        <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Business name<input name="business" autoComplete="organization" required value={typed ?? business} onChange={(e) => setTyped(e.target.value)} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Anything we should know? (optional)<textarea name="message" rows={3} /></label>
        <button className="btn" type="submit" disabled={state === 'sending'}>Get my free mockup</button>
        <p role="status">{STATUS[state]}</p>
        <p className="fine">By sending this, you agree to our <a href="/terms/">Terms</a>. Our <a href="/privacy/">Privacy Policy</a> says how we use your details.</p>
      </form>
    </section>
  );
}

export function Page({ tone, business = '', children }: { tone: 'coral' | 'navy' | 'cream'; business?: string; children: ReactNode }) {
  useEffect(() => {
    if (calm) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });
    return () => lenis.destroy();
  }, []);
  /* The page is drawn by script, so jump to a #section from another page once it exists. */
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }), 60);
  }, []);
  return (
    <div className="page" data-tone={tone}>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">{children}</main>
      <Contact business={business} />
      <Ridges />
      <footer>
        <Logo big />
        <div><p>Parallax Web Design, McCall, Idaho</p><nav aria-label="Footer">{LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav></div>
        <div className="legal-links"><p>© 2026 Parallax Web Design</p><nav aria-label="Legal">{LEGAL.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav></div>
      </footer>
    </div>
  );
}
