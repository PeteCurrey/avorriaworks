import { NextResponse } from 'next/server';
import { serviceClient } from '@/lib/server/supabase';

export const runtime = 'nodejs';

const MAX = 4000;
const clean = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, MAX) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'bad request' }, { status: 400 });
  }

  // Honeypot, plus a floor on how fast a human can fill this in.
  if (clean(body.website)) return NextResponse.json({ ok: true });
  if (typeof body.elapsed === 'number' && body.elapsed < 2500) {
    return NextResponse.json({ ok: true });
  }

  const row = {
    name: clean(body.name),
    email: clean(body.email),
    company: clean(body.company),
    role: clean(body.role),
    phone: clean(body.phone),
    job_system: clean(body.job_system),
    team_size: clean(body.team_size),
    problem: clean(body.problem),
  };

  if (!row.name || !row.company || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(row.email)) {
    return NextResponse.json({ error: 'missing fields' }, { status: 422 });
  }

  const db = serviceClient();
  if (!db) {
    // Not configured yet. Fail loudly in the log rather than silently to the visitor.
    console.error('[demo] Supabase is not configured. Lost submission from', row.email);
    return NextResponse.json({ error: 'not configured' }, { status: 503 });
  }

  const { error } = await db.from('demo_requests').insert(row);
  if (error) {
    console.error('[demo] insert failed', error.message);
    return NextResponse.json({ error: 'insert failed' }, { status: 500 });
  }

  await notify(row);
  return NextResponse.json({ ok: true });
}

async function notify(row: Record<string, string>) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_DELIVERY_EMAIL;
  if (!key || !to) return;

  const lines = [
    `Name: ${row.name}`,
    `Email: ${row.email}`,
    `Company: ${row.company}`,
    `Role: ${row.role || 'not given'}`,
    `Phone: ${row.phone || 'not given'}`,
    `Runs today: ${row.job_system}`,
    `Engineers: ${row.team_size}`,
    '',
    'What is not working:',
    row.problem || 'not given',
  ].join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Avorria <demo@avorria.com>',
        to: [to],
        reply_to: row.email,
        subject: `Demo request: ${row.company}`,
        text: lines,
      }),
    });
    if (!res.ok) console.error('[demo] notify failed', res.status);
  } catch (e) {
    console.error('[demo] notify threw', e);
  }
}
