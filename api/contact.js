import nodemailer from 'nodemailer';

// Contact form endpoint: sends each submission to Gmail and Telegram at the same time.
// Runs server-side (Vercel function, or the Vite dev server) so the credentials never reach the browser.

const reply = (status, body) => Response.json(body, { status });
const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const oneLine = (value, max) => text(value, max).replace(/\s+/g, ' ');

async function sendTelegram({ token, chatId }, lines) {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: `📩 New portfolio message\n\n${lines}` }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    const { description } = await res.json().catch(() => ({}));
    throw new Error(`${res.status} ${description ?? ''}`);
  }
}

async function sendGmail({ user, pass, to }, { name, email, projectType }, lines) {
  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
  await transport.sendMail({
    from: { name: 'Portfolio contact form', address: user },
    to,
    replyTo: { name, address: email },
    subject: `${projectType} inquiry from ${name}`,
    text: lines,
  });
}

export async function POST(request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== 'object') return reply(400, { ok: false, error: 'invalid' });
  if (data.website) return reply(200, { ok: true }); // honeypot filled in: a bot

  const form = {
    name: oneLine(data.name, 100),
    email: oneLine(data.email, 200),
    projectType: oneLine(data.projectType, 60) || 'General',
    message: text(data.message, 3000),
  };
  if (!form.name || !form.message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.email)) {
    return reply(400, { ok: false, error: 'invalid' });
  }

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  const lines = `Name: ${form.name}\nEmail: ${form.email}\nProject: ${form.projectType}\n\n${form.message}`;

  const channels = [];
  if (GMAIL_USER && GMAIL_APP_PASSWORD) {
    const gmail = { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, ''), to: CONTACT_TO || GMAIL_USER };
    channels.push(['Gmail', sendGmail(gmail, form, lines)]);
  } else console.warn('[contact] Gmail is not configured');
  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    channels.push(['Telegram', sendTelegram({ token: TELEGRAM_BOT_TOKEN, chatId: TELEGRAM_CHAT_ID }, lines)]);
  } else console.warn('[contact] Telegram is not configured');

  if (!channels.length) return reply(503, { ok: false, error: 'not_configured' });

  const results = await Promise.allSettled(channels.map(([, sending]) => sending));
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`[contact] ${channels[i][0]} failed:`, r.reason?.message);
  });
  // One delivered copy is enough: reporting an error would make the visitor resend and duplicate it.
  const delivered = results.some((r) => r.status === 'fulfilled');
  return delivered ? reply(200, { ok: true }) : reply(502, { ok: false, error: 'delivery_failed' });
}
