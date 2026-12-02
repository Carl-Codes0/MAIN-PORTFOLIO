// Vercel serverless function. Sends the contact form through Resend; the API key never reaches the browser.
import { validateContact } from '../src/lib/contact.js';

const json = (body: unknown, status = 200) => Response.json(body, { status });
const hits = new Map<string, number[]>();

export async function POST(request: Request): Promise<Response> {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) return json({ ok: false, error: 'Email delivery is not configured.' }, 503);

  // Best-effort throttle (per warm instance).
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return json({ ok: false, error: 'Too many messages. Try again later.' }, 429);
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown> | null;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }
  if (body?.company) return json({ ok: true }); // honeypot

  const text = (v: unknown) => (typeof v === 'string' ? v : '');
  const input = { name: text(body?.name), email: text(body?.email), message: text(body?.message) };
  const errors = validateContact(input);
  if (Object.keys(errors).length) return json({ ok: false, errors }, 422);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
      to: [CONTACT_TO],
      reply_to: input.email.trim(),
      subject: `Portfolio message from ${input.name.trim().replace(/[\r\n]+/g, ' ')}`,
      text: `${input.message.trim()}\n\n— ${input.name.trim()} <${input.email.trim()}>`,
    }),
  });
  if (!res.ok) {
    console.error('Resend failed', res.status, await res.text());
    return json({ ok: false, error: 'Delivery failed.' }, 502);
  }
  return json({ ok: true });
}
