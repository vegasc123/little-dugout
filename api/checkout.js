// POST /api/checkout  { items: [...], lang: 'en' | 'es' }  ->  { url }  (the Stripe page where the customer pays)
// The secret key (STRIPE_SECRET_KEY) lives in the Vercel project settings; it never reaches the browser.
import Stripe from 'stripe';
import { buildSession } from '../lib/checkout.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.STRIPE_SECRET_KEY) return res.status(503).json({ error: 'checkout-not-configured' });
  let built;
  try { built = buildSession({ items: req.body && req.body.items, lang: req.body && req.body.lang, origin: siteOrigin(req) }); }
  catch (e) { return res.status(400).json({ error: e.message }); }
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create(built.params);
    return res.status(200).json({ url: session.url });
  } catch (e) {
    console.error('checkout failed', e && e.message);
    return res.status(502).json({ error: 'checkout-failed' });
  }
}

function siteOrigin(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  if (!/^[a-z0-9.-]+(:\d+)?$/i.test(host)) throw new Error('bad host');
  return (host.startsWith('localhost') ? 'http://' : 'https://') + host;
}
