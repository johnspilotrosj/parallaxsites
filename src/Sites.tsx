/* Example sites, drawn in code: one per trade, each with its own type, color and art. They take whatever
   business name the visitor types. They are examples, not clients, so nothing on them is a claim about a real business. */
import type { CSSProperties, ReactNode } from 'react';
import '@fontsource/young-serif/latin-400.css';
import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource-variable/bodoni-moda/standard-italic.css';
import './sites.css';

export const TRADES = [
  { id: 'cafe', label: 'Café', line: 'Coffee, breakfast and fresh bread.', go: 'See the menu', links: ['Menu', 'Hours', 'Find us'] },
  { id: 'plumber', label: 'Plumber', line: 'Burst pipe? Call and we’ll head over.', go: 'Call now', links: ['Services', 'Area', 'Reviews'] },
  { id: 'rafting', label: 'River guide', line: 'Half-day and full-day trips.', go: 'Book a trip', links: ['Trips', 'Guides', 'Gear'] },
  { id: 'salon', label: 'Salon', line: 'Cuts, color and blowouts.', go: 'Book a chair', links: ['Services', 'Stylists', 'Hours'] },
] as const;
export type Trade = (typeof TRADES)[number]['id'];

export const FALLBACK = 'Your Business';
export const domain = (name: string) => (name.toLowerCase().normalize('NFD').replace(/&/g, 'and').replace(/[^a-z0-9]/g, '') || 'yourbusiness') + '.com';

/* Names run from "Bo's" to "Payette Lake Plumbing & Heating", so the type is sized to the name: try one to three
   lines and keep whichever sets it largest. width and max are in cqw; em is the average letter width of the face. */
function fit(name: string, width: number, max: number, em: number, tall: number) {
  const words = name.trim().split(/\s+/);
  let best = { size: 0, lines: [name] };
  for (let n = 1; n <= Math.min(3, words.length); n++) {
    const cap = Math.max(...words.map((w) => w.length), Math.ceil(name.length / n));
    for (let limit = cap; limit <= name.length; limit++) {
      const lines: string[] = [];
      for (const w of words) {
        const last = lines[lines.length - 1];
        if (last !== undefined && last.length + 1 + w.length <= limit) lines[lines.length - 1] = `${last} ${w}`; else lines.push(w);
      }
      if (lines.length > n) continue;
      const size = Math.min(max, width / (Math.max(...lines.map((l) => l.length)) * em), tall / lines.length);
      if (size > best.size + 0.2) best = { size, lines };
      break;
    }
  }
  return best;
}
const FACE: Record<Trade, { wide: [number, number, number, number]; phone: [number, number, number, number] }> = {
  cafe: { wide: [50, 13, 0.6, 26], phone: [84, 22, 0.6, 62] },
  plumber: { wide: [70, 14, 0.86, 24], phone: [86, 20, 0.86, 54] },
  rafting: { wide: [74, 13, 0.8, 19], phone: [86, 20, 0.8, 54] },
  salon: { wide: [47, 15, 0.52, 30], phone: [84, 26, 0.52, 70] },
};

const Cup = () => (
  <svg viewBox="0 0 400 400">
    <circle cx="206" cy="212" r="186" fill="#000" opacity=".16" />
    <circle cx="200" cy="200" r="184" fill="#fff7e6" /><circle cx="200" cy="200" r="146" fill="#f3e3c3" />
    <rect x="296" y="178" width="92" height="44" rx="22" fill="#fff7e6" transform="rotate(-32 200 200)" />
    <circle cx="200" cy="200" r="116" fill="#fffdf7" /><circle cx="200" cy="200" r="99" fill="#6b3a1e" />
    <g fill="#f0c88f"><path d="M200 262c-46-26-62-54-58-80 4-24 38-30 58-4 20-26 54-20 58 4 4 26-12 54-58 80z" /></g>
    <path d="M200 238c-28-17-39-35-36-51 3-14 24-17 36 0 12-17 33-14 36 0 3 16-8 34-36 51z" fill="#6b3a1e" /><path d="M200 216c-13-8-19-17-17-25 2-7 12-8 17 1 5-9 15-8 17-1 2 8-4 17-17 25z" fill="#f0c88f" />
  </svg>
);
const Bun = () => (
  <svg viewBox="0 0 200 200"><circle cx="104" cy="107" r="90" fill="#000" opacity=".16" /><circle cx="100" cy="100" r="90" fill="#d98b3a" />
    <path d="M100 100c0-10 14-10 16 2 2 16-18 24-32 14-18-14-12-42 12-48 30-8 58 16 54 48-4 36-42 54-76 42-38-14-52-58-32-92" fill="none" stroke="#8a4a18" strokeWidth="9" strokeLinecap="round" />
    <path d="M52 62c18-18 40-26 66-22M160 118c-4 20-16 34-32 42" fill="none" stroke="#fff4dc" strokeWidth="8" strokeLinecap="round" /></svg>
);
const Pipe = () => (
  <svg viewBox="0 0 800 330" preserveAspectRatio="xMaxYMid slice">
    <path d="M-60 74H560a70 70 0 0 1 70 70v0a70 70 0 0 0 70 70H900" fill="none" stroke="#c98f00" strokeWidth="96" />
    <path d="M-60 66H560a78 78 0 0 1 78 78v-8a70 70 0 0 0 70 70H900" fill="none" stroke="#ffc800" strokeWidth="80" />
    <path d="M-60 44H560" stroke="#ffe27a" strokeWidth="12" /><path d="M730 184H900" stroke="#ffe27a" strokeWidth="12" />
    <g fill="#0b1f7a"><rect x="494" y="8" width="44" height="124" rx="8" /><rect x="716" y="148" width="44" height="124" rx="8" /></g>
    <path className="drip" d="M640 262c22 30 30 42 30 56a30 30 0 0 1-60 0c0-14 8-26 30-56z" fill="#9fd4ff" />
  </svg>
);
const River = () => (
  <svg viewBox="0 100 800 360" preserveAspectRatio="xMidYMax slice">
    <circle cx="668" cy="176" r="56" fill="#ff8a3d" />
    <path d="M0 300l130-40 90 20 130-84 70 38 130-118 100 104 60-34 90 60v214H0z" fill="#8cc4b8" />
    <path d="M550 116l-50 45 34-6 18 24 20-22 24 6z" fill="#f2fbf7" />
    <path d="M0 300l120-62 110 56 130-70 120 74 140-66 180 80v160H0z" fill="#3f8f86" />
    <path d="M0 330l160-30 170 34 190-36 280 40v130H0z" fill="#16514f" />
    <path d="M390 336c-40 20 60 34 0 58-70 26-190 30-260 66h560c-30-40-130-46-150-70-18-24 10-40-40-54z" fill="#dff4f2" />
    <g transform="rotate(-6 440 398)"><ellipse cx="440" cy="412" rx="84" ry="20" fill="#e2471d" /><ellipse cx="440" cy="404" rx="66" ry="11" fill="#16302f" />
      <g fill="#ffd23f"><rect x="394" y="380" width="20" height="28" rx="8" /><rect x="430" y="378" width="20" height="28" rx="8" /><rect x="466" y="380" width="20" height="28" rx="8" /></g>
      <g fill="#16302f"><circle cx="404" cy="372" r="9" /><circle cx="440" cy="370" r="9" /><circle cx="476" cy="372" r="9" /></g>
      <path d="M380 372l-26 52M500 372l28 50" stroke="#16302f" strokeWidth="5" strokeLinecap="round" /></g>
  </svg>
);
const HAIR = ['#5a1230', '#8f1f45', '#c93a5e', '#5a1230', '#e8746f', '#8f1f45', '#5a1230', '#c93a5e', '#8f1f45', '#5a1230'];
const Hair = () => (
  <svg viewBox="0 0 400 500" preserveAspectRatio="xMaxYMid slice">
    {HAIR.map((c, i) => <path key={i} d={`M${130 + i * 34} -40C${-10 + i * 34} 90 ${250 + i * 34} 190 ${110 + i * 34} 310S${40 + i * 40} 470 ${120 + i * 34} 560`} fill="none" stroke={c} strokeWidth="35" />)}
  </svg>
);
const ART: Record<Trade, ReactNode> = { cafe: <><i className="a-cup"><Cup /></i><i className="a-bun"><Bun /></i></>, plumber: <Pipe />, rafting: <River />, salon: <Hair /> };

export function Site({ trade, name = '', phone = false, alt = false }: { trade: Trade; name?: string; phone?: boolean; alt?: boolean }) {
  const t = TRADES.find((x) => x.id === trade)!;
  const { size, lines } = fit(name.trim() || FALLBACK, ...FACE[trade][phone ? 'phone' : 'wide']);
  return (
    <div className={`ex ex-${trade}`} data-phone={phone || undefined} data-alt={alt || undefined} key={trade} style={{ '--fit': `${size.toFixed(2)}cqw` } as CSSProperties}>
      <div className="ex-art">{ART[trade]}</div>
      <div className="ex-nav">{phone ? <b className="ex-bars"><i /><i /></b> : t.links.map((l) => <span key={l}>{l}</span>)}</div>
      <div className="ex-body"><strong>{lines.map((l, i) => <span key={i}>{l}</span>)}</strong><p>{t.line}</p><em>{t.go}</em></div>
    </div>
  );
}
export const Browser = ({ url, tag, children }: { url: string; tag?: string; children: ReactNode }) => (
  <div className="browser"><div className="b-bar"><i /><i /><i /><b>{url}</b>{tag && <em key={tag}>{tag}</em>}</div><div className="b-view">{children}</div></div>
);
export const Phone = ({ children }: { children: ReactNode }) => <div className="phone"><div>{children}</div></div>;
