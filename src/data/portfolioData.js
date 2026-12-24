export const personalInfo = {
  firstName: 'Huzaifa',
  name: 'Huzaifa Sarmad',
  title: 'Software & AI Engineer',
  tagline:
    'I build web and mobile applications, AI agents and workflow automations that are simple, effective, and make a real difference for users.',
  bioIntro:
    'Software Engineer with 5+ years of experience building production web applications and REST APIs with NestJS, Node.js, Express.js, React and Angular. I also build AI agents and workflow automations with Claude, OpenAI, RAG, n8n, Make and Zapier, and use AI coding agents in a spec-driven, test-gated workflow. Experienced in system architecture, PostgreSQL, MongoDB, multi-tenant systems and AWS/GCP deployment, delivering real estate, finance, marketplace and sports analytics products with on-site and remote teams.',
  email: 'huzaifa8300@gmail.com',
  web3formsKey: '684be902-67b5-4e3e-bf75-f29817161c44',
  resumeUrl: '/HuzaifaSarmad_resume.pdf',
  quote: 'Success is when preparation meets opportunity.',
  github: 'https://github.com/huzaifasarmad1',
  linkedin: 'https://www.linkedin.com/in/huzaifasarmad/',
  upwork: 'https://upwork.com/freelancers/huzaifas47',

};

export const typewriterRoles = ['Software Engineer', 'AI Engineer', 'Automation Engineer'];

export const stats = [
  { label: 'Experience', value: '5+ years' },
  { label: 'Specialty', value: 'APIs & Multi-Tenant Systems' },
  { label: 'Focus', value: 'AI Agents & Automation' },
];

export const skillCategories = [
  {
    title: 'AI Engineering',
    skills: ['AI Agents', 'RAG', 'Generative AI', 'OpenAI API', 'Claude', 'MCP', 'Prompt Design', 'Cursor'],
  },
  {
    title: 'Workflow Automation',
    skills: ['n8n', 'Make.com', 'Zapier', 'GoHighLevel', 'CRM Integration'],
  },
  {
    title: 'Architecture & Design',
    skills: ['System Architecture', 'Database Design', 'API Design', 'Multi-Tenant Systems', 'Software Modularization', 'Performance Optimization'],
  },
  {
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'Go'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'NestJS', 'Express.js', 'GraphQL', 'WebSockets', 'Apache Kafka'],
  },
  {
    title: 'Frontend & Mobile',
    skills: ['React', 'Next.js', 'Angular', 'React Native', 'Ionic'],
  },
  {
    title: 'Data',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Nginx', 'Jenkins'],
  },
  {
    title: 'Professional Skills',
    skills: ['Problem Solving', 'Product Strategy', 'Feature Planning', 'Code Review', 'Client Communication', 'Remote Collaboration'],
  },
];

export const projects = [
  {
    id: 1,
    title: 'ScoutAU',
    location: 'Australia',
    period: '2025 – 2026',
    description:
      'Basketball scouting database for agents, coaches and general managers to find, evaluate and track Australian talent across NBL, NBL1 and national-team-eligible prospects. Includes pro-grade stats, verified scouting reports, player comparisons and exportable reports.',
    image: '/projects/scoutau.jpg',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'TypeScript'],
    liveUrl: 'https://scoutau.com.au/',
    codeUrl: '',
  },
  {
    id: 2,
    title: 'Cash Canvas',
    location: 'France',
    period: '2025 – 2026',
    description:
      'Financial management platform for tracking income, expenses, investments and debts in one place. Includes CashBot, an OpenAI-based assistant that gives users insights on their finances, shared household canvases and multi-currency support.',
    image: '/projects/cashcanvas.jpg',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'TypeScript', 'OpenAI API'],
    liveUrl: 'https://www.mycashcanvas.com/',
    codeUrl: '',
  },
  {
    id: 3,
    title: 'SwapCo',
    location: 'Australia',
    period: '2023 – 2024',
    description:
      'Mobile app where users swap goods and services, from household tools to local treatments, on a shared exchange platform.',
    image: '/projects/swapco.jpg',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    liveUrl: 'https://swapco.com.au/',
    codeUrl: '',
  },
  {
    id: 4,
    title: 'Remmi',
    location: 'Australia',
    period: '2022 – 2023',
    description:
      'Online real estate platform for finding homes, comparing listings and connecting buyers, sellers and renters with local agents.',
    image: '/projects/remmi.jpg',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    liveUrl: 'https://remmi.com.au/',
    codeUrl: '',
  },
  {
    id: 5,
    title: 'Falaya',
    location: 'United States',
    period: '2020 – 2021',
    description:
      'Flat-fee real estate brokerage and closing platform that helps sellers list on the MLS, Zillow, Realtor.com, Redfin and Trulia. Sellers manage leads, offers, tasks and documents in a mobile app with transaction support.',
    image: '/projects/falaya.jpg',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    liveUrl: 'https://falaya.com/',
    codeUrl: '',
  },
];

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Codeswave — Islamabad, Pakistan',
    period: '07/2023 – Present',
    highlights: [
      'Build and maintain applications with NestJS, Express.js and React, using AI coding agents in a spec-driven workflow: requirements and acceptance criteria first, agent plan reviewed, then implementation.',
      'Build AI agents for document extraction, lead qualification and customer support, grounded in client data with Claude, OpenAI and RAG.',
      'Automate CRM, marketing and operations workflows with n8n, Make, Zapier and GoHighLevel.',
      'Scope agent tasks to single modules with explicit context (relevant files, interfaces, project conventions) and iterate on failing tests and review feedback.',
      'Enforce guardrails on agents: scoped permissions, secrets kept in environment variables and out of agent context, and CI gates on unit tests, ESLint and TypeScript type checks before merge.',
      'Design PostgreSQL schemas and multi-tenancy that keeps each client organization’s data isolated and secure.',
      'Review every diff before merge, with focus on authentication, tenant data isolation and database migrations.',
      'Deploy on AWS and GCP; troubleshoot and optimize performance; join code reviews and feature planning.',
    ],
  },
  {
    role: 'API Developer',
    company: 'Xenex Media — Remote, Australia',
    period: '07/2022 – 06/2023',
    highlights: [
      'Built scalable REST APIs with Node.js and Express, and web interfaces with Angular.',
      'Implemented MongoDB and PostgreSQL queries; planned software modularization and database architecture from data analysis.',
      'Optimized MongoDB and PostgreSQL queries to improve API response times.',
      'Worked with a distributed team in Australia, delivering features through code reviews and regular releases.',
      'Documented API endpoints for frontend developers and other team members.',
      'Fixed bugs and enforced clean, consistent code with ESLint and coding best practices.',
    ],
  },
  {
    role: 'Junior Software Engineer',
    company: 'Hydrofarm — Rawalpindi, Pakistan',
    period: '11/2021 – 06/2022',
    highlights: [
      'Developed Ionic mobile apps with Bootstrap interfaces, and REST APIs with Node.js, Express and MongoDB.',
      'Integrated mobile apps with backend APIs and Firebase services.',
      'Designed SQL and NoSQL queries across PostgreSQL, MongoDB and Firebase.',
      'Worked with senior engineers to deliver features and fix bugs in production apps.',
    ],
  },
  {
    role: 'Backend Engineer (Intern)',
    company: 'Asasa Technologies — Islamabad, Pakistan',
    period: '06/2019 – 11/2019',
    highlights: [
      'Developed Node.js REST APIs with MongoDB and documented them in Swagger/OpenAPI.',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Software Engineering',
    school: 'International Islamic University, Islamabad',
    period: '2017 – 2021',
  },
];

export const testimonials = [
  {
    quote:
      'Huzaifa is truly the best, Always helpful and prompt he is great at fixing things when stuff changes. And gets it done quickly at a fair price.',
    name: 'Steve V.',
    role: 'London, GB · Systems & ongoing support',
  },
  {
    quote:
      'Worked well with Huzaifa and communication was great throughout the whole project. Would work with him again in future and I highly recommend him.',
    name: 'Artwell K.',
    role: 'Huddersfield, GB · Product engineering',
  },
  {
    quote:
      'Hired Huzaifa for a 2-part project, first part is complete with no issues whatsoever. Great communication and kept me updated throughout. Would recommend & use again! Looking forward to a seamless and impressive second part of the project.',
    name: 'Corrine J.',
    role: 'Luton, GB · Multi-phase product build',
  },
  {
    quote: 'Excellent work - will use again',
    name: 'Nicholas S.',
    role: 'Palmers Green, GB · Website feature delivery',
  },
];

export const whyWorkWithMe = [
  'Production-ready web applications and REST APIs',
  'AI agents and workflow automation that replace manual work',
  'Spec-driven development, tested and reviewed before every merge',
  'Secure multi-tenant systems with isolated client data',
  'Clear communication with on-site and remote teams',
];

export const whyWorkHighlight = {
  title: 'AI Agents & Automation',
  text: 'The simplest solution that fits, from a basic automation to a full AI agent',
};

export const achievements = [
  {
    highlight: '5+',
    title: 'Years of Experience',
    description:
      'Building production web applications and REST APIs with NestJS, Node.js, Express.js, React and Angular.',
  },
  {
    highlight: 'AI',
    title: 'Agents & Automation',
    description:
      'AI agents built with Claude, OpenAI and RAG, and workflow automation with n8n, Make, Zapier and GoHighLevel.',
  },
  {
    highlight: '4',
    title: 'Product Domains',
    description:
      'Delivered real estate, finance, marketplace and sports analytics products with on-site and remote teams.',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const serviceOptions = [
  'Web Development',
  'Mobile Application',
  'AI Agents',
  'Workflow Automation',
  'Others',
];
