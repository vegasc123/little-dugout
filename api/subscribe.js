// POST /api/subscribe  { email, lang: 'en' | 'es' }  ->  { ok: true }
// Saves a newsletter email in the same database as the designs and orders (table "subscribers").
import { neon } from '@neondatabase/serverless';
import { cleanEmail } from '../lib/email.js';

let ready = null;
function db() {
  const sql = neon(process.env.DATABASE_URL);
  if (!ready) {
    ready = sql`create table if not exists subscribers (
      email text primary key,
      lang text not null,
      created_at timestamptz not null default now()
    )`.catch((e) => { ready = null; throw e; });
  }
  return ready.then(() => sql);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: 'database-not-configured' });
  let email;
  try { email = cleanEmail(req.body && req.body.email); } catch (e) { return res.status(400).json({ error: e.message }); }
  try {
    const sql = await db();
    // Signing up twice is fine, and the answer is the same so nobody can find out who is on the list.
    await sql`insert into subscribers (email, lang) values (${email}, ${req.body.lang === 'es' ? 'es' : 'en'}) on conflict (email) do nothing`;
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('subscribe failed', e && e.message);
    return res.status(500).json({ error: 'server' });
  }
}
