/* One script for all five legal pages; the address decides which one shows. The words are in legal-text.tsx. */
import { boot, Page, PEOPLE } from './base';
import { ADDRESS, DOCS, UPDATED } from './legal-text';

const doc = DOCS.find((d) => location.pathname.startsWith(d.path.slice(0, -1))) ?? DOCS[0];
const id = (t: string) => t.toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-');

boot(
  <Page tone="navy">
    <section className="top-band legal-top"><h1 className="big">{doc.title}</h1><p>{doc.lead}</p></section>
    <div className="legal">
      <nav aria-label="On this page"><h2>On this page</h2><ol>{doc.parts.map(([t]) => <li key={t}><a href={`#${id(t)}`}>{t}</a></li>)}</ol></nav>
      <article>
        <p className="when">Last updated {UPDATED}</p>
        {doc.parts.map(([t, body]) => <section key={t} id={id(t)}><h2>{t}</h2>{body}</section>)}
        <section>
          <h2>Reach us</h2>
          <p>Use the <a href="#contact">contact form</a>, write to Parallax Web Design, {ADDRESS}, or call or text {PEOPLE.map((p, i) => <span key={p.name}>{i > 0 && ' or '}{p.first} at <a href={`tel:${p.tel}`}>{p.phone}</a></span>)}.</p>
        </section>
      </article>
    </div>
  </Page>,
);
