import parsePhone from 'libphonenumber-js/max';
import nodemailer from 'nodemailer';

// Contact form endpoint: sends each submission to Gmail and Telegram at the same time.
// Runs server-side (Vercel function, or the Vite dev server) so the credentials never reach the browser.

const reply = (status, body) => Response.json(body, { status });
const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const oneLine = (value, max) => text(value, max).replace(/\s+/g, ' ');

// Returns the number in international form, or '' unless it is a real mobile number range in its country.
// Numbers without a country code are read as Bangladeshi. This checks the number, not who owns it.
function mobileNumber(value) {
  const digits = oneLine(value, 30).replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6)); // Bangla digits to 0-9
  if (!/^[+\d\s.()-]+$/.test(digits)) return '';
  const phone = parsePhone(digits, 'BD');
  if (!phone?.isValid() || !['MOBILE', 'FIXED_LINE_OR_MOBILE'].includes(phone.getType())) return '';
  // Typical made-up numbers: 01700000000, 01712345678.
  if (/(\d)\1{6}$|(?:12345678|87654321)$/.test(phone.number)) return '';
  return `${phone.formatInternational()} (${phone.country})`;
}

// Per visitor: at most 3 messages in 10 minutes. Kept in memory, so it slows spam down but each server instance counts separately.
const WINDOW = 10 * 60 * 1000;
const LIMIT = 3;
const recent = new Map();
function tooMany(ip) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times.at(-1) > WINDOW) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= LIMIT) return true;
  recent.set(ip, [...times, now]);
  return false;
}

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

async function sendGmail({ user, pass, to }, { name, phone, email, projectType }, lines) {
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
    ...(email && { replyTo: { name, address: email } }),
    subject: `${projectType} inquiry from ${name} (${phone})`,
    text: lines,
  });
}

export async function POST(request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== 'object') return reply(400, { ok: false, error: 'invalid' });
  if (data.website) return reply(200, { ok: true }); // honeypot filled in: a bot

  const form = {
    name: oneLine(data.name, 100),
    phone: mobileNumber(data.phone),
    email: oneLine(data.email, 200),
    projectType: oneLine(data.projectType, 60) || 'General',
    message: text(data.message, 3000),
  };
  if (!form.phone) return reply(400, { ok: false, error: 'phone' });
  const emailOk = !form.email || /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.email);
  if (!form.name || !form.message || !emailOk) {
    return reply(400, { ok: false, error: 'invalid' });
  }

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  const lines = `Name: ${form.name}\nMobile: ${form.phone}\nEmail: ${form.email || 'not given'}\nProject: ${form.projectType}\n\n${form.message}`;

  const ip = request.headers.get('x-real-ip'); // set by Vercel, visitors cannot fake it
  if (ip && tooMany(ip)) return reply(429, { ok: false, error: 'too_many' });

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
  if (!delivered) recent.delete(ip); // our failure should not count against the visitor
  return delivered ? reply(200, { ok: true }) : reply(502, { ok: false, error: 'delivery_failed' });
}
