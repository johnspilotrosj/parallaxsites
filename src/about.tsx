import { Big, boot, Page, PEOPLE } from './base';

const BIO = [
  ['John has spent years building websites and running digital marketing, so the design, the wording and how you show up on Google get handled together.',
    'Outside of web design, John is a Muay Thai fighter, an EMT and a student pilot. The ring taught discipline, EMT work taught staying calm when things go sideways, and flight training taught running the checklist every single time.'],
  ['Ethan lives in McCall and runs a mobile car detailing business here, so the owner’s side of this is familiar ground: the phone, the bookings, and how much depends on people finding you online.',
    'Ethan designed and built that business’s website to do one job, get people to book.',
    'Outside of work, Ethan runs and skis, and is passionate about helping people.'],
];
const POINTS = [
  ['We answer', 'Call or text and you get one of us. Updates are usually done the same or next business day.'],
  ['We’re straight with you', 'If one page is all you need, we’ll say so.'],
  ['You own it', 'No long-term contract, ever. Your site and your domain stay in your name.'],
];

function Person({ i }: { i: number }) {
  const p = PEOPLE[i];
  return (
    <section className={i ? 'person flip' : 'person'}>
      <div className="photo"><img src={p.photo} alt={p.name} width="480" height="600" /></div>
      <div><h2>{p.name}</h2>{BIO[i].map((t) => <p key={t}>{t}</p>)}<a className="btn" href={`tel:${p.tel}`}>Call or text {p.phone}</a></div>
    </section>
  );
}

boot(
  <Page tone="coral">
    <section className="top-band"><Big lines={['Hi. We’re John', 'and Ethan.']} /><p>We’re the whole company: two web designers in McCall, Idaho.</p></section>
    <Person i={0} />
    <Person i={1} />
    <section className="points">{POINTS.map(([h, b]) => <div key={h}><h2>{h}.</h2><p>{b}</p></div>)}</section>
  </Page>,
);
