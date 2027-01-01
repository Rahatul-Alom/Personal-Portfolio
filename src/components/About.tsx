import { Code, Compass, Cpu, Database, Layers, MessageCircle, ShieldCheck, Smartphone, Sparkles, Target, Wrench } from 'lucide-react';
import { DEVELOPER_INFO as D } from '../data/portfolioData';
import { Section } from './Section';
import { Reveal } from './Reveal';
// import { LearningCard } from './LearningCard';

const SKILLS = [
  { title: 'AI integration', text: 'Chatbots, live data analysis and smart suggestions built into real products.', Icon: Sparkles },
  { title: 'Frontend', text: 'Precise interfaces with React, Next.js and modern CSS.', Icon: Code },
  { title: 'Backend', text: 'Robust pipelines with Express.js, PHP and Laravel MVC.', Icon: Cpu },
  { title: 'Database', text: 'Relational modeling in MySQL and flexible MongoDB documents.', Icon: Database },
  { title: 'Mobile apps', text: 'Android and iPhone apps that share one backend with the web.', Icon: Smartphone },
  { title: 'Problem solving', text: 'Turning real business requirements into maintainable software.', Icon: Compass },
];

const REASONS = [
  { title: 'One developer for the whole product', text: 'Website, mobile app, backend and database, built to work together from day one.', Icon: Layers },
  { title: 'Your business comes first', text: 'I learn how your team works before I write code, so the software fits the way you already do things.', Icon: Target },
  { title: 'AI where it helps', text: 'Chatbots, live data analysis and smart suggestions, added only where they save you time.', Icon: Sparkles },
  { title: 'Checked before release', text: 'I review the design, code, quality and security before anything reaches your customers.', Icon: ShieldCheck },
  { title: 'Clear updates at every step', text: 'You always know what is done, what comes next and what I need from you.', Icon: MessageCircle },
  { title: 'Easy to grow later', text: 'Clean, organised code, so new features can be added without starting over.', Icon: Wrench },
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
        <div className="card p-6 sm:p-8">
          <h3 className="text-xl font-semibold">Why choose me</h3>
          <div className="mt-5 flex items-center gap-4 rounded-2xl bg-accent/10 p-5">
            <p className="text-5xl font-semibold tracking-tight text-accent">5+</p>
            <p className="leading-snug"><span className="block font-semibold">years of experience</span><span className="text-sm text-muted">building software for real businesses</span></p>
          </div>
          <ul className="mt-7 space-y-6">
            {REASONS.map(({ title, text, Icon }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent"><Icon className="size-5" /></span>
                <div>
                  <h4 className="font-semibold">{title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-primary mt-8 w-full !py-3">Discuss your project</a>
        </div>
        {/* <LearningCard /> */}
      </aside></Reveal>
    </div>
  </Section>
);
