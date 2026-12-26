import { Briefcase, Calendar } from 'lucide-react';
import { DEVELOPER_INFO as D, JOURNEY_ITEMS } from '../data/portfolioData';
import { Section } from './Section';
import { Reveal } from './Reveal';

export const Journey = () => {
  return (
    <Section id="journey" eyebrow="Journey" title="Experience & milestones" intro={D.tagline}>
      <ol className="ml-2 space-y-8 border-l border-line">
        {JOURNEY_ITEMS.map((j) => (
          <li key={j.number} className="relative pl-8">
            <span className="absolute -left-[7px] top-7 size-3.5 rounded-full border-2 border-accent bg-bg" />
            <Reveal><div className="card card-hover p-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
                <span className="flex items-center gap-1.5"><Calendar className="size-4 text-accent" />{j.date}</span>
                <span className="flex items-center gap-1.5"><Briefcase className="size-4 text-accent" />{j.company}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold">{j.role}</h3>
              <p className="mt-2 leading-relaxed text-muted">{j.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{j.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </div></Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
};
