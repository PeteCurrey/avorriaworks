import { NextResponse } from 'next/server';
import { serviceClient } from '@/lib/server/supabase';

export const runtime = 'nodejs';

const clean = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 2000) : '');

/** Saves a Stack Map only when the visitor chooses to send it. */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'bad request' }, { status: 400 });
  }

  if (clean(body.website)) return NextResponse.json({ ok: true });

  const row = {
    email: clean(body.email),
    job_system: clean(body.job_system),
    web_built: clean(body.web_built),
    team_size: clean(body.team_size),
    breaks: Array.isArray(body.breaks) ? body.breaks.slice(0, 20).map(String) : [],
  };

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(row.email)) {
    return NextResponse.json({ error: 'email required' }, { status: 422 });
  }

  const db = serviceClient();
  if (!db) {
    console.error('[stack-map] Supabase is not configured. Lost submission from', row.email);
    return NextResponse.json({ error: 'not configured' }, { status: 503 });
  }

  const { error } = await db.from('stack_maps').insert(row);
  if (error) {
    console.error('[stack-map] insert failed', error.message);
    return NextResponse.json({ error: 'insert failed' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
