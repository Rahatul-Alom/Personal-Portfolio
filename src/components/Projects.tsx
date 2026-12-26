import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Section } from './Section';
import { Reveal } from './Reveal';
import { LazyScene } from './LazyScene';

export const Projects = () => (
  <Section id="work" alt eyebrow="Selected work" title="Products & systems I’ve built"
    intro="Case studies covering client interfaces, backend logic and data design.">
    <div className="space-y-20 sm:space-y-28">
      {PROJECTS.map((p, i) => {
        const links = [
          { href: p.liveUrl, label: 'Live site', Icon: ExternalLink },
          { href: p.repoUrl, label: 'Source code', Icon: Github },
          { href: p.caseStudyUrl, label: 'Case study', Icon: ArrowUpRight },
        ].filter((l) => l.href);
        return (
          <Reveal key={p.id}><article id={`project-${p.id}`} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
              <p className="text-sm text-muted"><span className="font-medium text-accent">Project {p.number}</span> · {p.category}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
              <ul className="mt-5 space-y-2">
                {p.highlights.slice(0, 5).map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm">{/\bAI\b/.test(h) ? <Sparkles className="mt-0.5 size-4 shrink-0 text-pink-500" /> : <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />}{h}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">{p.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              <div className="mt-6 flex flex-wrap gap-3">
                {links.map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Icon className="size-4" />{label}</a>
                ))}
                {!links.length && <a href="#contact" className="btn-primary">Discuss a similar project <ArrowUpRight className="size-4" /></a>}
              </div>
              <details className="group mt-6 rounded-xl border border-line bg-surface px-4 py-3 text-sm">
                <summary className="cursor-pointer font-medium marker:text-accent">Architecture & data model</summary>
                <p className="mt-3 leading-relaxed text-muted">{p.architectureDetails}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{p.databaseSchema.map((t) => <code key={t} className="rounded bg-subtle px-2 py-0.5 font-mono text-xs">{t}</code>)}</div>
              </details>
            </div>
            <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-1' : ''}`}><LazyScene name={p.mockupType} /></div>
          </article></Reveal>
        );
      })}
    </div>
  </Section>
);
