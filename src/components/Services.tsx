import { ArrowRight, CheckCircle2, Code2, Cpu, Database, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import type { ServiceItem } from '../types';
import { Section } from './Section';
import { Reveal } from './Reveal';
import { LazyScene } from './LazyScene';

const ICONS = [Code2, Cpu, Database];
const AI = SERVICES.find((s) => s.featured);
const CORE = SERVICES.filter((s) => !s.featured);

// The one card with a moving gradient edge, so AI integration is what the eye lands on.
const AiFeature = ({ s }: { s: ServiceItem }) => (
  <Reveal className="mb-6"><article id="ai" className="relative scroll-mt-24 overflow-clip rounded-3xl p-0.5 shadow-2xl shadow-accent/20">
    <div aria-hidden className="ai-edge animate-spin-slow absolute left-1/2 top-1/2 aspect-square w-[300%] lg:w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(var(--accent),#ec4899,#06b6d4,var(--accent))] [animation-duration:12s]" />
    <div className="relative grid grid-cols-1 items-center gap-10 rounded-[22px] bg-surface p-6 sm:p-10 lg:grid-cols-2">
      <div>
        <h3 className="flex items-center gap-3 text-3xl font-semibold tracking-tight sm:text-4xl"><Sparkles className="size-8 shrink-0 text-pink-500" /><span className="ai-text">{s.title}</span></h3>
        <p className="mt-3 text-lg font-medium">{s.tagline}</p>
        <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
        <ul className="mt-6 space-y-2.5">
          {s.deliverables.map((d) => <li key={d} className="flex items-start gap-2.5 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />{d}</li>)}
        </ul>
        <a href="#contact" className="btn-primary group mt-8 shadow-lg shadow-accent/30">Add AI to your project <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></a>
      </div>
      <LazyScene name="ai" />
    </div>
  </article></Reveal>
);

export const Services = () => (
  <Section id="services" eyebrow="What I do" title="Services & capabilities"
    intro="Focused expertise across modern frontend, reliable backends and well-structured data.">
    {AI && <AiFeature s={AI} />}
    <div className="grid gap-6 md:grid-cols-3">
      {CORE.map((s, i) => {
        const Icon = ICONS[i] ?? Code2;
        return (
          <Reveal key={s.number} delay={i * 130} className="h-full"><article className="card card-hover group flex h-full flex-col p-6 sm:p-7">
            <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-fg"><Icon className="size-5" /></span>
            <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
            <p className="mt-1 text-sm font-medium text-accent">{s.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
            <ul className="mb-6 mt-5 space-y-2">
              {s.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />{d}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 border-t border-line pt-5">
              {s.technologies.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </article></Reveal>
        );
      })}
    </div>
  </Section>
);
