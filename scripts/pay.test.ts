/* Run with `npm test`. Guards the pay page: every button must open a real, live Stripe payment link,
   and every price printed on /pay/ must be a price that src/prices.ts also says. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { ADDON_LINES, PACKAGES, PAY_LINKS, linkState, payHref, payMode } from '../src/pay.ts';
import { ADDONS, TIERS } from '../src/prices.ts';

test('linkState tells real Stripe links from everything else', () => {
  assert.equal(linkState(''), 'none');
  assert.equal(linkState('https://buy.stripe.com/abc123'), 'live');
  assert.equal(linkState('https://buy.stripe.com/test_abc123'), 'test');
  assert.equal(linkState('https://dashboard.stripe.com/payment-links/plink_1'), 'invalid');
  assert.equal(linkState('https://buy.stripe.com.evil.example/abc'), 'invalid');
  assert.equal(linkState('http://buy.stripe.com/abc123'), 'invalid');
});

test('every link is a live Stripe payment link, and no two are the same', () => {
  const links = Object.entries(PAY_LINKS);
  for (const [key, url] of links) assert.equal(linkState(url), 'live', `${key} is not a live Stripe link`);
  assert.equal(new Set(links.map(([, url]) => url)).size, links.length, 'two buttons share one link');
  assert.equal(payMode(PAY_LINKS), 'live');
});

test('payHref tags a payment with the business it is for', () => {
  const url = 'https://buy.stripe.com/abc123';
  assert.equal(payHref(url), url);
  assert.equal(payHref(url, 'acme-plumbing'), `${url}?client_reference_id=acme-plumbing`);
  assert.equal(payHref(url, 'Acme & Sons <x>'), `${url}?client_reference_id=AcmeSonsx`);
  assert.equal(payHref(`${url}?a=1`, 'acme'), `${url}?a=1&client_reference_id=acme`);
  assert.equal(payHref('', 'acme'), '');
});

test('every button on the page has a link, and every link has a button', () => {
  const used = [...PACKAGES.flatMap((p) => p.lines), ...ADDON_LINES].map((l) => l.key).sort();
  assert.deepEqual(used, Object.keys(PAY_LINKS).sort());
});

test('package prices match src/prices.ts', () => {
  for (const p of PACKAGES) {
    const tier = TIERS.find((t) => t.name === p.name);
    assert.ok(tier, `${p.name} is not a package in prices.ts`);
    const said = `${tier.price} ${tier.per}`;
    for (const l of p.lines) assert.ok(said.split(/\s+/).includes(l.price), `${p.name}: ${l.price} is not in prices.ts ("${said}")`);
  }
  assert.deepEqual(PACKAGES.map((p) => p.name), TIERS.map((t) => t.name));
});

test('add-on prices match src/prices.ts', () => {
  for (const l of ADDON_LINES) {
    const addon = ADDONS.find((a) => a.name === l.name);
    assert.ok(addon, `${l.name} is not an add-on in prices.ts`);
    assert.ok(addon.price.startsWith(l.price), `${l.name}: ${l.price} does not match "${addon.price}"`);
  }
  assert.equal(ADDON_LINES.length, ADDONS.length);
});

test('the amount on each button is the amount on its row', () => {
  for (const l of [...PACKAGES.flatMap((p) => p.lines), ...ADDON_LINES]) {
    const amount = /\$[\d,]+/.exec(l.cta)?.[0];
    if (amount) assert.equal(amount, l.price, `button "${l.cta}" does not match ${l.price}`);
  }
});
