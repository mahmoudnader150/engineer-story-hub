// Vercel Function: POST /api/contact
// Sends contact-form messages through Resend from the server, so there is no
// browser-side key, no expiring Gmail connection and no per-form activation.

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? 'mahnader222@gmail.com';
// Until a domain is verified in Resend, only onboarding@resend.dev can send,
// and only to the email address that owns the Resend account.
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set');
    return json({ error: 'Email service is not configured.' }, 500);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || name.length > 200) return json({ error: 'Please enter your name.' }, 400);
  if (!EMAIL_RE.test(email) || email.length > 320) return json({ error: 'Please enter a valid email.' }, 400);
  if (!message || message.length > 10_000) return json({ error: 'Please enter a message.' }, 400);

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      reply_to: email,
      subject: `Portfolio message from ${name.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!response.ok) {
    console.error('Resend error', response.status, await response.text());
    return json({ error: 'Failed to send message.' }, 502);
  }

  return json({ ok: true });
}
