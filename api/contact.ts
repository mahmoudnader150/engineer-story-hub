// Vercel Function: POST /api/contact
// Sends contact-form messages straight from your own Gmail account over SMTP.
// No third-party email service. Requires one env var in Vercel:
//   GMAIL_APP_PASSWORD  – a 16-character Google "App password"
// Optional: GMAIL_USER (defaults to the address below).
import nodemailer from 'nodemailer';

const GMAIL_USER = process.env.GMAIL_USER ?? 'mahnader222@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export async function POST(request: Request) {
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');
  if (!pass) {
    console.error('GMAIL_APP_PASSWORD is not set');
    return json({ error: 'not_configured' }, 503);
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

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: GMAIL_USER, pass },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${GMAIL_USER}>`,
      to: GMAIL_USER,
      replyTo: `"${name.replace(/["\r\n]/g, '')}" <${email}>`,
      subject: `Portfolio message from ${name.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch (err) {
    console.error('Gmail SMTP error', err);
    return json({ error: 'send_failed' }, 502);
  }

  return json({ ok: true });
}
