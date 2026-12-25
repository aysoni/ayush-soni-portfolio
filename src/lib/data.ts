import type { IconName } from '@/components/ui/Icon'

export const personal = {
  name: 'Ayush Soni',
  role: 'Backend Software Engineer',
  tagline: 'I build scalable microservices and AI-augmented backend systems that power mission-critical platforms.',
  email: 'soniayush2104@gmail.com',
  phone: '+91 8690678559',
  location: 'Pune, India',
  linkedin: 'https://linkedin.com/in/soni-ayush',
  github: 'https://github.com/aysoni',
  navLogo: 'AS',
  /** Base filename without .pdf — download appends `_YYYY-MM-DD` before `.pdf` */
  resumeFileBase: 'Ayush_Soni_Resume',
  /** Served from public/resume/ */
  resumePublicPath: '/resume/Ayush_Soni_Resume.pdf',
}

export const typedPhrases = [
  'Backend Software Engineer',
  'Microservices Architect',
  'Spring Boot Developer',
  'AI-Augmented Engineer',
  'Systems Builder',
]

export const heroStats = [
  { value: '3', label: 'Years Exp.' },
  { value: '20+', label: 'Projects' },
  { value: '30%', label: 'API Latency ↓' },
  { value: '700+', label: 'Commits' },
]

export interface RichTextSegment {
  text: string
  tone?: 'strong' | 'highlight'
}

export const aboutParagraphs: RichTextSegment[][] = [
  [
    { text: "I'm a " },
    { text: 'Backend Software Engineer', tone: 'strong' },
    { text: ' at Virtusa, Pune, focused on enterprise Spring Boot microservices, Kafka-driven workflows, and secure REST APIs for enterprise IT governance and data-reconciliation platforms.' },
  ],
  [
    { text: 'I care about ' },
    { text: 'performance and reliability', tone: 'strong' },
    { text: ' — from SQL tuning and indexing to OAuth2/JWT and production incident response.' },
  ],
  [
    { text: 'Recent impact: ' },
    { text: '~30% faster APIs', tone: 'strong' },
    { text: ', ' },
    { text: '~40% quicker reports', tone: 'strong' },
    { text: ', and significant reduction in manual steps via Camunda BPM automation.' },
  ],
  [
    { text: 'I also lean on ' },
    { text: 'AI-assisted development tools', tone: 'strong' },
    { text: ' like Claude and Amazon Q to accelerate boilerplate scaffolding, debugging, and code review — shipping faster without cutting corners on quality.' },
  ],
]

export const aboutTags = [
  'Java 11', 'Spring Boot', 'Microservices', 'Kafka', 'PostgreSQL', 'Oracle SQL',
  'Camunda BPM', 'Docker', 'Jenkins', 'CI/CD', 'JUnit', 'OAuth2', 'AI-Assisted Dev',
]

export interface SkillItem {
  name: string
  icon: IconName
  tier: 'Production' | 'Strong' | 'Working Knowledge' | 'AI-Augmented'
  tools: string[]
  filled: number
  total: number
}

export interface SkillGroup {
  tier: string
  description: string
  skills: SkillItem[]
}

export const skillCapabilities: SkillGroup[] = [
  {
    tier: 'Production Experience',
    description: 'Technologies powering enterprise systems, SLA compliance, and mission-critical APIs.',
    skills: [
      { name: 'Java 11 / SE', icon: 'java', tier: 'Production', tools: ['Streams', 'Multithreading', 'JVM Tuning'], filled: 5, total: 5 },
      { name: 'Spring Boot & Microservices', icon: 'leaf', tier: 'Production', tools: ['Spring Security', 'REST APIs', 'Spring Data JPA'], filled: 5, total: 5 },
      { name: 'Oracle SQL & PostgreSQL', icon: 'database', tier: 'Production', tools: ['Query Optimization', 'Composite Indexes', 'Schema Design'], filled: 5, total: 5 },
      { name: 'Apache Kafka', icon: 'stream', tier: 'Production', tools: ['Event Streaming', 'Consumer Groups', 'Decoupled Pipelines'], filled: 4, total: 5 },
      { name: 'Spring Security & OAuth2', icon: 'lock', tier: 'Production', tools: ['JWT Authentication', 'RBAC', 'Stateless API Security'], filled: 4, total: 5 },
      { name: 'JUnit & Service Testing', icon: 'vials', tier: 'Production', tools: ['Unit Testing', 'Regression Suites', 'Mockito'], filled: 4, total: 5 },
    ],
  },
  {
    tier: 'Working Knowledge',
    description: 'Workflow orchestration, container infrastructure, and supporting frameworks.',
    skills: [
      { name: 'Camunda BPM', icon: 'project-diagram', tier: 'Working Knowledge', tools: ['Workflow Automation', 'BPMN 2.0', 'Task Workers'], filled: 4, total: 5 },
      { name: 'Docker & CI/CD Pipelines', icon: 'docker', tier: 'Working Knowledge', tools: ['Containerization', 'Jenkins', 'GitLab CI'], filled: 4, total: 5 },
      { name: 'Redis Caching', icon: 'bolt', tier: 'Working Knowledge', tools: ['Session Store', 'In-Memory Cache', 'Spring Cache'], filled: 3, total: 5 },
      { name: 'React & Frontend', icon: 'react', tier: 'Working Knowledge', tools: ['Component State', 'Async APIs', 'Next.js'], filled: 3, total: 5 },
    ],
  },
  {
    tier: 'AI-Augmented & Practices',
    description: 'AI engineering workflows and architectural practices that accelerate delivery with high code quality.',
    skills: [
      { name: 'AI-Assisted Development', icon: 'robot', tier: 'AI-Augmented', tools: ['Claude (Anthropic)', 'Kiro IDE/CLI', 'Prompt Engineering'], filled: 4, total: 5 },
      { name: 'AI Code Review & Testing', icon: 'code', tier: 'AI-Augmented', tools: ['Scaffolding', 'Debugging', 'Unit Test Generation'], filled: 4, total: 5 },
      { name: 'Architecture & Practices', icon: 'sitemap', tier: 'AI-Augmented', tools: ['REST API Design', 'SQL Optimisation', 'Agile & Prod Support'], filled: 5, total: 5 },
    ],
  },
]

export interface ExperienceProject {
  client: string
  name: string
  desc: string
  tech: string[]
  metrics: string[]
}

export interface ExperienceEntry {
  role: string
  company: string
  location: string
  period: string
  bullets: RichTextSegment[][]
  projects?: ExperienceProject[]
}

/**
 * NOTE: Client names and internal system codenames have been generalized
 * below to respect employer/client confidentiality (NDA) obligations.
 */
export const experience: ExperienceEntry[] = [
  {
    role: 'Engineer (Promoted from Associate Engineer, Jan 2024 – Dec 2025)',
    company: 'Virtusa',
    location: 'Pune, India',
    period: 'Jan 2024 – Present',
    bullets: [
      [{ text: 'Designed and maintained enterprise-grade Spring Boot microservices and REST APIs powering IT governance and discrepancy management platforms handling high-volume enterprise transactions.' }],
      [{ text: 'Led root cause analysis and resolution of P1/P2 production incidents, restoring SLA compliance and improving mean time to recovery (MTTR).' }],
      [{ text: 'Implemented OAuth2 and JWT-based authentication flows within Spring Security to secure REST APIs across microservices boundaries.' }],
      [
        { text: 'Integrated ' },
        { text: 'Apache Kafka', tone: 'highlight' },
        { text: ' for asynchronous event-driven communication between services, improving system decoupling and throughput.' },
      ],
      [{ text: 'Collaborated with QA, DevOps, and business stakeholders across cross-functional teams throughout the SDLC, contributing to CI/CD pipeline maintenance via Jenkins and GitLab (Git).' }],
      [{ text: 'Leveraged AI-assisted development tools, including Claude and Kiro, to accelerate boilerplate code scaffolding, debugging, unit test generation, and code review, improving sprint delivery velocity.' }],
    ],
    projects: [
      {
        client: 'Global Telecommunications Client',
        name: 'Network Discrepancy Detection Platform',
        desc: 'Backend microservices supporting automated discrepancy detection between network topology and inventory datasets for a large-scale enterprise environment, processing millions of records per run.',
        tech: [
          'Java',
          'Spring Boot',
          'PostgreSQL',
          'Microservices',
          'GraphQL',
          'OAuth 2.0',
          'Kafka',
          'Camunda BPM',
          'Groovy',
        ],
        metrics: [
          '🔐 Migrated authentication from SAML to OAuth 2.0 using Azure AD-issued Bearer & PoP tokens via a role-based API gateway',
          '🛡️ Implemented mTLS architecture for service-to-service communication across backend microservices',
          '⚡ Replaced legacy multi-call REST flows with a single GraphQL API, reducing round trips and improving performance',
          '🔄 Refactored Camunda BPMN workflows and Groovy scripts to support GraphQL without disrupting remediation processes',
          '📡 Building an Apache Kafka asynchronous integration with an external application via API gateway for event-driven decoupling',
        ],
      },
      {
        client: 'Global Telecommunications Client',
        name: 'IT Governance Dashboard',
        desc: 'Core backend developer for an enterprise IT Governance Dashboard monitoring compliance and operational risk across large-scale infrastructure — built and maintained scalable Spring Boot microservices deployed on WebLogic.',
        tech: ['Java', 'Spring Boot', 'WebLogic', 'Oracle SQL', 'Hibernate/JPA'],
        metrics: [
          '🚀 30% faster API response time and ~35% improvement in data processing via Oracle SQL schema optimisation & strategic indexing',
          '🔒 Led development of the Vulnerability Management module for automated security risk analysis and compliance audit reporting',
          '🌐 Implemented RESTful APIs for front-end dashboards handling concurrent enterprise load with consistent sub-second response times',
          '🛠️ Led development of the Invoicing & Business Access Operation tools and extended backend services for the Finance tool',
        ],
      },
    ],
  },
  {
    role: 'Java Full Stack Developer Intern',
    company: 'Virtusa',
    location: 'Chennai, India (Remote)',
    period: 'May 2023 – Aug 2023',
    bullets: [
      [{ text: 'Built a full-stack web application using Spring Boot (backend) and React (frontend), delivering REST APIs for authentication, content management, and social features.' }],
      [{ text: 'Implemented backend services using Java, Spring Boot, Hibernate/JPA, and SQL; wrote JUnit tests to ensure service reliability.' }],
      [{ text: 'Optimised React components and asynchronous API calls, measurably improving client-side responsiveness and reducing unnecessary re-renders.' }],
    ],
  },
]

/** Personal projects only — client work lives under `experience[].projects` */
export const projects: {
  num: string
  client: string
  iconName: IconName
  diagramType: 'taskflow-arch' | 'social-arch'
  name: string
  desc: string
  tech: string[]
  metrics: string[]
  links: { github: string; live: string; caseStudy: string }
}[] = [
  {
    num: '01',
    client: 'PERSONAL PROJECT',
    iconName: 'network-wired',
    diagramType: 'taskflow-arch',
    name: 'TaskFlow — Team Task-Board Platform',
    desc: 'Dockerized team task-board platform with a React frontend, two independent Spring Boot microservices, an Nginx API gateway, and per-service PostgreSQL databases.',
    tech: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker', 'Nginx'],
    metrics: [
      '🧩 Service-owned databases & API gateway enforcing clear microservice boundaries',
      '🔐 JWT-based authentication and REST APIs for account, project, and task management',
      '🚀 Dockerized across local, free-tier, and production environments with automatic HTTPS via Caddy',
      '🔁 CI/CD-ready workflow with independent service builds and tagged container image deploys',
    ],
    links: {
      github: 'https://github.com/aysoni',
      live: '#projects',
      caseStudy: '#projects',
    },
  },
  {
    num: '02',
    client: 'PERSONAL PROJECT',
    iconName: 'server',
    diagramType: 'social-arch',
    name: 'Social Media Backend Platform',
    desc: 'RESTful backend microservices for user management, posts, likes, and comments — designed for horizontal scalability and long-term maintainability.',
    tech: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL', 'JUnit'],
    metrics: [
      '📊 25% improvement in DB query performance via strategic indexing',
      '🧱 RESTful microservices for user management, posts, likes, and comments',
      '♾️ Stateless REST APIs improving horizontal scalability and long-term maintainability',
      '📄 Server-side pagination & sorting to reduce payload size under load',
    ],
    links: {
      github: 'https://github.com/aysoni',
      live: '#projects',
      caseStudy: '#projects',
    },
  },
]

export const certifications: { iconName: IconName; name: string; issuer: string }[] = [
  { iconName: 'java', name: 'Oracle Certified Professional: Java SE 11 Developer', issuer: 'Oracle · Jan 2025' },
  { iconName: 'robot', name: 'Gen AI Assisted Engineer', issuer: 'Virtusa · Dec 2024' },
  { iconName: 'sync-alt', name: 'Agile Methodology', issuer: 'Cognizant · Mar 2023' },
]

export const education = {
  degree: 'B.Tech — CSE (AI & Data Science)',
  university: 'DIT University, Dehradun',
  period: 'Jul 2019 – Dec 2023',
  cgpa: '8.30 / 10.0',
}

export const blogPosts = [
  {
    slug: 'optimising-spring-boot-apis',
    title: 'How I improved API response times by 30% in Spring Boot',
    date: 'March 10, 2026',
    isoDate: '2026-03-10',
    readTime: '5 min read',
    excerpt: 'A deep-dive into SQL indexing strategies, HikariCP tuning, and N+1 query elimination that helped us hit sub-200ms p95 latency on a high-traffic enterprise platform.',
    tags: ['Spring Boot', 'Performance', 'SQL'],
  },
  {
    slug: 'kafka-vs-rabbitmq-microservices',
    title: 'Kafka vs RabbitMQ: Lessons from a real microservices migration',
    date: 'February 20, 2026',
    isoDate: '2026-02-20',
    readTime: '7 min read',
    excerpt: "After migrating a discrepancy detection platform from synchronous REST calls to Kafka event streams, here's what I wish I had known before we started.",
    tags: ['Kafka', 'Microservices', 'Architecture'],
  },
  {
    slug: 'camunda-bpm-workflow-automation',
    title: 'Automating approval pipelines with Camunda BPM',
    date: 'January 15, 2026',
    isoDate: '2026-01-15',
    readTime: '6 min read',
    excerpt: 'How we used Camunda BPM to replace a fragile, manual multi-step remediation process — cutting human intervention by 50% and making workflows auditable.',
    tags: ['Camunda', 'BPM', 'Automation'],
  },
]
