import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/contact';

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin) {
    let sameHost = false;
    try {
      const source = new URL(origin);
      // Next can normalize the internal URL to localhost while preserving the visitor's Host.
      const hosts = [request.headers.get('host'), new URL(request.url).host];
      sameHost = ['http:', 'https:'].includes(source.protocol) && hosts.includes(source.host);
    } catch { /* Reject a malformed Origin. */ }
    if (!sameHost || request.headers.get('sec-fetch-site') === 'cross-site') {
      return NextResponse.json({ error: 'Send your brief from the portfolio.' }, { status: 403 });
    }
  }
  // Keep the request bounded before parsing even when no Content-Length is sent.
  const reader = request.body?.getReader();
  const decoder = new TextDecoder();
  let body = '';
  let size = 0;
  try {
    if (!reader) throw new Error('Missing body');
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > 16000) {
        await reader.cancel();
        return NextResponse.json({ error: 'The brief is too long.' }, { status: 413 });
      }
      body += decoder.decode(chunk.value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return NextResponse.json({ error: 'The brief could not be read.' }, { status: 400 });
  }
  let input: unknown;
  try { input = JSON.parse(body); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const result = contactSchema.safeParse(input);
  if (!result.success) return NextResponse.json({ error: 'Check the fields and try again.' }, { status: 400 });

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    return NextResponse.json({ error: 'Email delivery is not configured yet.' }, { status: 503 });
  }
  const { name, email, message } = result.data;
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: CONTACT_FROM, to: [CONTACT_TO], reply_to: email, subject: 'New portfolio project brief', text: `From: ${name} <${email}>\n\n${message}` }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return NextResponse.json({ sent: true });
  } catch { /* Report a retryable failure without exposing provider details. */ }
  return NextResponse.json({ error: 'The brief could not be sent. Please try again.' }, { status: 502 });
}
