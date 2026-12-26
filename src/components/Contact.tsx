import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Copy, Github, Linkedin, LoaderCircle, Mail, TriangleAlert } from 'lucide-react';
import { DEVELOPER_INFO as D } from '../data/portfolioData';
import { Section } from './Section';
import { Reveal } from './Reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'phone' | 'too_many';
const PHONE_HELP = 'Enter a real mobile number, for example 01XXX-XXXXXX. Outside Bangladesh, start with + and your country code.';
// Quick check while typing; api/contact.js then checks the number against each country's real mobile ranges.
const phoneLooksOk = (v: string) => {
  const n = v.replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6)).replace(/[\s.()-]/g, '');
  return /^(?:(?:\+|00)?880)?0?1[3-9]\d{8}$/.test(n) || /^\+(?!880)[1-9]\d{6,14}$/.test(n);
};
// `website` is a honeypot: hidden from people, so only bots fill it in.
const EMPTY = { name: '', phone: '', email: '', type: 'SaaS / ERP / POS', message: '', website: '' };

export const Contact = () => {
  const [f, setF] = useState(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const phoneRef = useRef<HTMLInputElement>(null);
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(D.email); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    catch { window.location.href = `mailto:${D.email}`; }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!phoneLooksOk(f.phone)) { setStatus('phone'); phoneRef.current?.focus(); return; }
    setStatus('sending');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: f.name, phone: f.phone, email: f.email, projectType: f.type, message: f.message, website: f.website }), signal: AbortSignal.timeout(25000) });
      const data = await r.json().catch(() => null) as { ok?: boolean; error?: string } | null;
      if (data?.error === 'phone') { setStatus('phone'); phoneRef.current?.focus(); return; }
      if (data?.error === 'too_many') { setStatus('too_many'); return; }
      if (!r.ok || !data?.ok) throw new Error(String(r.status));
      setStatus('sent');
      setF(EMPTY);
    } catch { setStatus('error'); }
  };

  const social = [{ href: D.github, label: 'GitHub', Icon: Github }, { href: D.linkedin, label: 'LinkedIn', Icon: Linkedin }].filter((s) => s.href);

  return (
    <Section id="contact" eyebrow="Get in touch" title="Let’s build something useful."
      intro="Have a project, product or business problem in mind? Tell me about it and let’s find a practical solution.">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5"><div className="space-y-6">
          <div className="card flex items-center justify-between gap-3 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"><Mail className="size-5" /></span>
              <div className="min-w-0"><p className="text-xs text-muted">Email</p><a href={`mailto:${D.email}`} className="block truncate text-sm font-medium hover:text-accent">{D.email}</a></div>
            </div>
            <button onClick={copyEmail} className="btn-ghost !px-3.5 !py-2" aria-live="polite">
              {copied ? <><CheckCircle2 className="size-4 text-emerald-500" />Copied</> : <><Copy className="size-4" />Copy</>}
            </button>
          </div>
          {!!social.length && (
            <div className="flex flex-wrap gap-3">
              {social.map(({ href, label, Icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Icon className="size-4" />{label}</a>)}
            </div>
          )}
        </div></Reveal>

        <Reveal delay={150} className="lg:col-span-7"><div className="card p-6 sm:p-8">
          {status === 'sent' ? (
            <div className="py-10 text-center" role="status">
              <CheckCircle2 className="mx-auto size-12 text-emerald-500" />
              <h3 className="mt-4 text-2xl font-semibold">Message sent</h3>
              <p className="mx-auto mt-2 max-w-sm text-muted">Thanks for reaching out — I’ll get back to you soon.</p>
              <button onClick={() => setStatus('idle')} className="btn-ghost mt-6">Write another message</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')} />
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">Name</label>
                  <input id="c-name" className="field" required maxLength={100} autoComplete="name" placeholder="Your name or company" value={f.name} onChange={set('name')} /></div>
                <div><label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium">Mobile number</label>
                  <input ref={phoneRef} id="c-phone" type="tel" className={`field ${status === 'phone' ? '!border-red-500' : ''}`} required maxLength={30} autoComplete="tel" placeholder="+880 1XXX XXXXXX"
                    aria-invalid={status === 'phone'} aria-describedby={status === 'phone' ? 'c-phone-error' : undefined}
                    value={f.phone} onChange={(e) => { set('phone')(e); if (status === 'phone') setStatus('idle'); }} />
                  {status === 'phone' && <p id="c-phone-error" role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">{PHONE_HELP}</p>}</div>
              </div>
              <div><label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">Email <span className="font-normal text-muted">(optional)</span></label>
                <input id="c-email" type="email" className="field" maxLength={200} autoComplete="email" pattern="[^\s@]+@[^\s@]+\.[^\s@]+" title="Enter a complete email address, for example you@company.com" placeholder="you@company.com" value={f.email} onChange={set('email')} /></div>
              <div><label htmlFor="c-type" className="mb-1.5 block text-sm font-medium">What do you need?</label>
                <select id="c-type" className="field" value={f.type} onChange={set('type')}>
                  <option value="SaaS / ERP / POS">SaaS / ERP / POS system</option>
                  <option value="E-commerce">E-commerce website</option>
                  <option value="Custom Web App">Custom web app</option>
                  <option value="Mobile App">Mobile app (Android / iPhone)</option>
                  <option value="AI Integration">AI integration</option>
                  <option value="Backend / API">Backend & database (Express / MySQL / MongoDB)</option>
                  <option value="Full-Time Role">Full-time or contract role</option>
                  <option value="Other">Something else</option>
                </select></div>
              <div><label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium">Message</label>
                <textarea id="c-msg" rows={5} className="field resize-y" required minLength={10} maxLength={3000} placeholder="Tell me about your project, timeline or the problem you’re solving…" value={f.message} onChange={set('message')} /></div>
              {(status === 'error' || status === 'too_many') && (
                <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0" />{status === 'too_many' ? 'You’ve sent several messages already. Please wait 10 minutes and try again.' : `Couldn’t send your message. Please try again or email ${D.email} directly.`}
                </p>
              )}
              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full !py-3">
                {status === 'sending' ? <><LoaderCircle className="size-4 animate-spin" />Sending…</> : <>Send message <ArrowRight className="size-4" /></>}
              </button>
            </form>
          )}
        </div></Reveal>
      </div>
    </Section>
  );
};
