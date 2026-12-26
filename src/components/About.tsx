import { ArrowUpRight, Code, Compass, Cpu, Database, GraduationCap, Smartphone, Sparkles } from 'lucide-react';
import { DEVELOPER_INFO as D, LEARNING } from '../data/portfolioData';
import { Section } from './Section';
import { Reveal } from './Reveal';

const SKILLS = [
  { title: 'AI integration', text: 'Chatbots, live data analysis and smart suggestions built into real products.', Icon: Sparkles },
  { title: 'Frontend', text: 'Precise interfaces with React, Next.js and modern CSS.', Icon: Code },
  { title: 'Backend', text: 'Robust pipelines with Express.js, PHP and Laravel MVC.', Icon: Cpu },
  { title: 'Database', text: 'Relational modeling in MySQL and flexible MongoDB documents.', Icon: Database },
  { title: 'Mobile apps', text: 'Android and iPhone apps that share one backend with the web.', Icon: Smartphone },
  { title: 'Problem solving', text: 'Turning real business requirements into maintainable software.', Icon: Compass },
];

export const About = () => (
  <Section id="about" alt eyebrow="About" title={D.introHeadline} intro={D.introDescription}>
    <div className="grid gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-7"><div>
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          <p>My work centers on turning complex operational challenges into intuitive, high-performance web applications. I believe software should be fast, reliable and straightforward to maintain over its entire lifecycle.</p>
          <p>By connecting responsive frontend components to solid server logic and structured data, I make sure applications don’t just look good — they hold up in production and deliver real business value.</p>
        </div>
        <div className="mt-8 rounded-2xl border border-accent/40 bg-accent/10 p-6">
          <h3 className="flex items-center gap-2.5 text-xl font-semibold"><Sparkles className="size-5 shrink-0 text-pink-500" /><span className="ai-text">My work with AI</span></h3>
          <p className="mt-3 leading-relaxed text-muted">I add AI where it saves people time. In my ERP system, it analyses sales, stock and orders in real time and answers questions in plain language. In my e-commerce platform, a chatbot helps shoppers find the right product.</p>
          <p className="mt-3 leading-relaxed text-muted">I start with the task that needs solving, connect the AI to the right data, and check its answers before anyone relies on them.</p>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Principles">
          {D.philosophyWords.map((w) => <li key={w} className="rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">{w}</li>)}
        </ul>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {SKILLS.map(({ title, text, Icon }) => (
            <div key={title} className="card card-hover p-5">
              <div className="flex items-center gap-2.5"><Icon className="size-4 text-accent" /><h3 className="font-semibold">{title}</h3></div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div></Reveal>
      <Reveal delay={150} className="lg:col-span-5"><aside>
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
      </aside></Reveal>
    </div>
  </Section>
);
