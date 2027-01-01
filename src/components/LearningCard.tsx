import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { LEARNING } from '../data/portfolioData';

// Hidden for now. To show it again, uncomment the two LearningCard lines in About.tsx.
export const LearningCard = () => (
  <div className="card card-hover p-6 sm:p-8">
    <h3 className="flex items-center gap-2.5 text-xl font-semibold"><GraduationCap className="size-6 shrink-0 text-accent" />Where I learned to code</h3>
    <p className="mt-3 leading-relaxed text-muted">Every developer has teachers. These two gave me the foundation I still build on.</p>
    <ul className="mt-6 space-y-6">
      {LEARNING.map(({ name, short, url, text }) => (
        <li key={name} className="border-t border-line pt-6">
          <a href={url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 font-semibold">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 font-mono text-sm text-accent">{short}</span>
            <span className="transition-colors group-hover:text-accent">{name}</span>
            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
        </li>
      ))}
    </ul>
    <p className="mt-6 rounded-xl bg-accent/10 px-4 py-3 text-sm font-medium">I’m grateful to both, and I’m still learning.</p>
  </div>
);
