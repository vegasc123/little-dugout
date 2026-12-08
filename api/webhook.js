// POST /api/webhook  Stripe tells us when an order is placed or paid. Needs STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET and DATABASE_URL.
// Orders are saved in the same database as the designs, so every order can be matched to its design.
import Stripe from 'stripe';
import { neon } from '@neondatabase/serverless';

export const config = { api: { bodyParser: false } };

let ready = null;
function db() {
  const sql = neon(process.env.DATABASE_URL);
  if (!ready) {
    ready = sql`create table if not exists orders (
      id text primary key,
      created_at timestamptz not null default now(),
      status text not null,
      payment_intent text,
      email text, name text, phone text,
      shipping jsonb, items jsonb,
      amount_total integer, kind text
    )`.catch((e) => { ready = null; throw e; });
  }
  return ready.then(() => sql);
}

function rawBody(req) {
  if (typeof req.body === 'string' || Buffer.isBuffer(req.body)) return Promise.resolve(req.body);
  return new Promise((ok, fail) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => ok(Buffer.concat(chunks)));
    req.on('error', fail);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) return res.status(503).json({ error: 'webhook-not-configured' });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  let event;
  try { event = stripe.webhooks.constructEvent(await rawBody(req), req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET); }
  catch (e) { return res.status(400).json({ error: 'bad signature' }); }
  try {
    if (event.type === 'checkout.session.completed') {
      const s = event.data.object;
      const items = Object.keys(s.metadata || {}).filter((k) => k.startsWith('item_')).sort().map((k) => s.metadata[k]);
      const ship = (s.collected_information && s.collected_information.shipping_details) || s.shipping_details || null;
      const status = s.payment_status === 'paid' ? 'paid' : 'awaiting-review';
      const sql = await db();
      await sql`insert into orders (id, status, payment_intent, email, name, phone, shipping, items, amount_total, kind)
        values (${s.id}, ${status}, ${s.payment_intent || null}, ${(s.customer_details && s.customer_details.email) || null},
          ${(s.customer_details && s.customer_details.name) || null}, ${(s.customer_details && s.customer_details.phone) || null},
          ${JSON.stringify(ship)}::jsonb, ${JSON.stringify(items)}::jsonb, ${s.amount_total}, ${(s.metadata && s.metadata.kind) || null})
        on conflict (id) do update set status = excluded.status`;
    } else if (event.type === 'payment_intent.succeeded') {
      const pi = event.data.object;
      const sql = await db();
      await sql`update orders set status = 'paid' where payment_intent = ${pi.id}`;
    }
    return res.status(200).json({ received: true });
  } catch (e) {
    console.error('webhook failed', e && e.message);
    return res.status(500).json({ error: 'webhook-failed' });
  }
}
