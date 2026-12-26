import { Project, TechItem, ServiceItem, JourneyItem } from '../types';

export const DEVELOPER_INFO = {
  name: 'Rahatul Alom',
  title: 'Full-Stack Web Developer',
  headlineLine1: 'Building',
  headlineLine2: 'digital',
  headlineLine3: 'experiences.',
  subheadline:
    'Full-Stack Web Developer building modern web applications, business systems and practical digital experiences.',
  tagline: 'From building software for clients to leading how it gets delivered.',
  introLabel: '01 / INTRO',
  introHeadline: 'I build software for real-world problems.',
  introDescription:
    'I focus on creating modern web applications, practical business systems and digital experiences that are fast, usable and maintainable.',
  philosophyWords: ['Think clear.', 'Build smart.', 'Ship better.'],
  status: 'Available for new roles & projects',
  email: 'muhammadrahatulalom@gmail.com',
  github: '',
  linkedin: '',
};

export const LEARNING = [
  {
    name: 'Programming Hero',
    short: 'PH',
    url: 'https://www.programming-hero.com',
    text: 'This is where it started. Building one project after another took me from my first web page to complete full-stack applications, and taught me to keep going when the code didn’t work.',
  },
  {
    name: 'Learn with Sumit',
    short: 'LWS',
    url: 'https://learnwithsumit.com',
    text: 'This is where I went deeper. Clear, patient lessons taught me to ask why something works, not just how, and to care about clean code that other people can read.',
  },
];

export const CORE_TECH_LIST = [
  'AI Integration',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'JavaScript',
  'React',
  'Next.js',
  'Express.js',
  'PHP',
  'Laravel',
  'MySQL',
  'MongoDB',
];

export const TECH_ITEMS: TechItem[] = [
  // FRONTEND
  // {
  //   name: 'HTML',
  //   category: 'frontend',
  //   role: 'Semantic Foundation',
  //   description: 'Clean, accessible, and standards-compliant document structures for resilient web experiences.',
  //   tag: 'Markup',
  // },
  // {
  //   name: 'CSS',
  //   category: 'frontend',
  //   role: 'Visual Architecture',
  //   description: 'Spatial layouts, flex/grid systems, responsive typography, and refined modern motion.',
  //   tag: 'Styling',
  // },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    role: 'Utility Framework',
    description: 'Engineered styling pipelines with custom design tokens, dark surfaces, and fluid spacing.',
    tag: 'Framework',
  },
  {
    name: 'JavaScript',
    category: 'frontend',
    role: 'Core Client Logic',
    description: 'Modern ES6+ syntax, asynchronous programming, event handling, and DOM performance.',
    tag: 'Language',
  },
  {
    name: 'React',
    category: 'frontend',
    role: 'Frontend UI Library',
    description: 'Component architecture, declarative rendering, custom hooks, and predictable state synchronization.',
    tag: 'UI Library',
  },
  {
    name: 'Next.js',
    category: 'frontend',
    role: 'Production React Framework',
    description: 'Server components, client routing, optimized rendering strategies, and integrated API layers.',
    tag: 'React Framework',
  },

  // BACKEND
  {
    name: 'Express.js',
    category: 'backend',
    role: 'Node.js Backend Framework',
    description: 'Lightweight, unopinionated server frameworks handling routing, middleware pipelines, and auth.',
    tag: 'Node Framework',
  },
  {
    name: 'PHP',
    category: 'backend',
    role: 'Server-Side Processing',
    description: 'Server-side processing, session management, and robust web runtimes for business applications.',
    tag: 'Backend Language',
  },
  {
    name: 'Laravel',
    category: 'backend',
    role: 'Enterprise PHP Framework',
    description: 'Eloquent ORM, authentication scaffolds, migration pipelines, and structured MVC architecture.',
    tag: 'PHP Framework',
  },

  // DATABASE
  {
    name: 'MySQL',
    category: 'database',
    role: 'Relational Database',
    description: 'ACID-compliant relational schemas, indexed queries, foreign keys, and normalized integrity.',
    tag: 'Relational SQL',
  },
  {
    name: 'PostgreSQL',
    category: 'database',
    role: 'Relational Database',
    description: 'Complex queries, JSON columns, full-text search, and dependable transactions for growing systems.',
    tag: 'Advanced SQL',
  },
  {
    name: 'SQLite',
    category: 'database',
    role: 'Embedded Database',
    description: 'Lightweight file-based storage for mobile apps, offline data, prototypes, and small tools.',
    tag: 'Embedded SQL',
  },
  {
    name: 'MongoDB',
    category: 'database',
    role: 'NoSQL Document Store',
    description: 'Flexible JSON-like document modeling, high-throughput storage, and agile aggregation pipelines.',
    tag: 'NoSQL Database',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '00',
    featured: true,
    title: 'AI integration',
    tagline: 'AI that works inside the software you already use.',
    description:
      'I connect AI models to your website, database and documents, so people can ask a question in plain words, get an answer from your own data and act on it straight away.',
    technologies: [],
    deliverables: [
      'Chat assistants that answer from your data',
      'Reading invoices, forms and documents',
      'Search that understands what people mean',
      'Automatic replies, reminders and reports',
    ],
  },
  {
    number: '01',
    title: 'Web applications',
    tagline: 'Modern applications built with React and Next.js.',
    description:
      'Engineered for speed, accessibility, and high visual fidelity. Building client interfaces that handle complex state seamlessly across devices with zero friction.',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
    deliverables: [
      'Modular component hierarchies',
      'Client & server state pipelines',
      'Spatial responsive design',
      'Interactive dashboards & tools',
    ],
  },
  {
    number: '02',
    title: 'Business systems',
    tagline: 'Practical systems for real-world business workflows.',
    description:
      'Operational platforms engineered to streamline real-world business operations, role-based workflows, inventory dispatch, and structured reporting.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Express.js'],
    deliverables: [
      'Role-based access authorization',
      'Operational business workflows',
      'Transactional ledger management',
      'Audit logging & system reporting',
    ],
  },
  {
    number: '03',
    title: 'Backend & APIs',
    tagline: 'Backend applications and APIs using Express.js and Laravel.',
    description:
      'Reliable backend systems handling business workflows, secure authentication, RESTful API contracts, middleware validation, and structured data schemas in MySQL and MongoDB.',
    technologies: ['Express.js', 'Laravel', 'PHP', 'MySQL', 'MongoDB'],
    deliverables: [
      'RESTful API architecture',
      'Middleware security & auth handling',
      'Relational & document database schemas',
      'Reliable server-side endpoints',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'erp-system',
    number: '01',
    title: 'SaaS / ERP system',
    category: 'SaaS · Business system',
    tagline: 'A practical SaaS & ERP system designed around real-world operational workflows.',
    description:
      'A practical multi-tenant SaaS and ERP system designed around real-world operational workflows. Built with a robust backend architecture, role-based authorization matrices, transactional data integrity, and AI that analyses business data as it comes in.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
    mockupType: 'erp',
    highlights: [
      'AI integration for plain-language questions and smart suggestions',
      'Real-time data analysis across sales, stock and orders',
      'Granular role-based permission matrices across operational departments',
      'ACID-compliant inventory and workflow dispatch transaction ledger',
      'Optimized indexed queries in MySQL for fast record lookups',
      'Server-side validation and structured error handling pipelines',
    ],
    architectureDetails:
      'Engineered using Laravel MVC design pattern with structured service repositories. MySQL maintains relational constraints across orders, users, inventory, and audit logs. Dynamic client interaction managed via modern JavaScript.',
    databaseSchema: ['users', 'roles_permissions', 'inventory_items', 'audit_logs', 'orders_ledger'],
  },
  {
    id: 'ecommerce-platform',
    number: '02',
    title: 'E-commerce platform',
    category: 'E-commerce · Web application',
    tagline: 'High-performance commerce experience with cart synchronization and checkout pipeline.',
    description:
      'A complete e-commerce solution focused on conversion speed, structured product indexing, secure checkout processing, real-time order status management, and an AI chatbot that helps shoppers.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    mockupType: 'ecommerce',
    highlights: [
      'AI chatbot that answers questions and suggests products',
      'Persistent cart state synchronization across client interactions',
      'Structured catalog search and categorical attribute filtering',
      'Secure checkout pipeline with server-side validation',
      'Administrative order review and status lifecycle tracking',
    ],
    architectureDetails:
      'Decoupled architecture connecting responsive semantic HTML5 and custom CSS layouts with PHP backend handlers. MySQL maintains normalized product variations, inventory counts, and order histories.',
    databaseSchema: ['products', 'categories', 'cart_sessions', 'orders', 'order_items', 'customers'],
  },
  {
    id: 'modern-webapp',
    number: '03',
    title: 'Modern web application',
    category: 'Full-stack · Web app',
    tagline: 'Reactive application with asynchronous state pipelines and document storage.',
    description:
      'A modern full-stack web application designed for fast, dynamic interactions. Combines React and Next.js frontend interfaces with an Express.js API backend and MongoDB document store.',
    technologies: ['React', 'Next.js', 'Express.js', 'MongoDB'],
    mockupType: 'webapp',
    highlights: [
      'Component-driven UI architecture with declarative state flow',
      'RESTful Express.js endpoint routing with input sanitization',
      'Flexible MongoDB document modeling for complex data objects',
      'Client-side optimistic updates for immediate user feedback',
    ],
    architectureDetails:
      'Built with Next.js and React delivering optimized UI rendering. An Express.js backend handles authentication tokens and API coordination, while MongoDB provides flexible collection storage.',
    databaseSchema: ['workspaces', 'tasks', 'telemetry_logs', 'user_preferences', 'audit_events'],
  },
  {
    id: 'mobile-app',
    number: '04',
    title: 'Mobile app development',
    category: 'Mobile · Android & iOS',
    tagline: 'Mobile apps connected to the same backend as your website.',
    description:
      'Mobile apps for Android and iPhone that feel quick and simple to use. They connect to the same backend as your website, so customers, orders and data stay in one place.',
    technologies: ['Android', 'iOS', 'REST API', 'Push notifications'],
    mockupType: 'mobile',
    highlights: [
      'One consistent experience on Android and iPhone',
      'Push notifications for orders, bookings and reminders',
      'Secure sign-in and live sync with your web system',
      'AI features such as chat and smart suggestions inside the app',
    ],
    architectureDetails:
      'The app talks to a REST API shared with the web application, so business rules live in one place. Sign-in uses tokens, and push notifications are sent from the server when something changes.',
    databaseSchema: ['users', 'devices', 'bookings', 'notifications'],
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    number: '01',
    date: '2024 – Present',
    role: 'Full-Stack Developer',
    company: 'Upwork',
    description:
      'I work with clients on Upwork to plan, build and improve web applications, from the first screen to the database behind it. The work covers responsive interfaces, secure APIs, business systems, online stores, mobile apps and AI features, with clear updates at every step.',
    technologies: [
      'HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React', 'Next.js', 'Express.js', 'PHP', 'Laravel',
      'MySQL', 'PostgreSQL', 'SQLite', 'MongoDB', 'REST API', 'AI integration', 'Mobile app development',
    ],
  },
  {
    number: '02',
    date: '2026 – Present',
    role: 'Chief Operating Officer (COO)',
    company: 'Vortex5',
    description:
      'I lead day-to-day operations and keep projects moving from plan to delivery. I shape how systems are designed, review the architecture and code, and check quality and security before release. I also study how the team works, so each project runs more smoothly than the last.',
    technologies: [
      'System design', 'System & code review', 'Operational analysis', 'Project monitoring',
      'Process optimization', 'Quality control', 'Security & bug analysis',
    ],
  },
];
