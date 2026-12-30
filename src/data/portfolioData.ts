export type ProjectCategory =
  | 'All'
  | 'AI & Collaboration'
  | 'Backend & API'
  | 'Marketplace & Maps';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  period: string;
  role: string;
  badge?: string;
  stackSummary: string;
  problemSolved: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  coverImage: string;
  bentoSpan:
    | 'col-span-1 md:col-span-7'
    | 'col-span-1 md:col-span-5'
    | 'col-span-1 md:col-span-12';
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  type:
    | 'Education'
    | 'AI & Collaboration'
    | 'Backend & API'
    | 'Marketplace & Maps';
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const PROFILE_DATA = {
  fullName: 'Nguyen Minh Hoang',
  displayName: 'Minh Hoang',
  monogram: 'MH',
  handle: 'stewie1305',
  title: 'Full-stack Developer · Information Systems Student',
  roles: [
    'Full-stack Developer',
    'React & TS Engineer',
    'Node.js & Express Dev',
    'IS Student @ FPTU',
  ],
  school: 'FPT University (2023 – 2026) · Major: Information Systems · GPA: 3.0/4.0',
  schoolShort: 'FPT University · IS (2023–2026)',
  gpa: '3.0/4.0',
  location: 'Ho Chi Minh City, Vietnam',
  locationShort: 'Ho Chi Minh City',
  email: 'hoang.1305.stewie@gmail.com',
  phone: '0888247889',
  website: 'https://www.mhoang.online',
  websiteDisplay: 'www.mhoang.online',
  ielts: '6.0',
  achievement: 'Top 100 – MoMo Tech Contest 2026 (Student Track)',
  availability: 'Open to Full-stack Developer Opportunities',
  heroTagline:
    'Information Systems student with hands-on experience in frontend and backend development using React, TypeScript, Node.js, and Express.js.',
  resumeSummary:
    'Information Systems student with hands-on experience in frontend and backend development using React, TypeScript, Node.js, and Express.js. Passionate about building scalable web applications and eager to grow as a Full-stack Developer.',
  aboutBio:
    'Information Systems student at FPT University (2023–2026, GPA: 3.0/4.0) with hands-on experience in frontend and backend development using React, TypeScript, Node.js, and Express.js. Familiar with state management (Zustand, TanStack React Query), RESTful API architecture, relational & NoSQL databases (SQL Server, MySQL, MongoDB), and component-based UI design. Passionate about building scalable web applications and eager to grow as a Full-stack Developer.',
  socials: {
    github: 'https://github.com/stewie1305',
    website: 'https://www.mhoang.online',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'icams',
    number: '01',
    name: 'ICAMS – AI Meeting Minutes',
    subtitle: 'AI-Powered Meeting Workspace, Transcription & Minutes Platform',
    category: 'AI & Collaboration',
    year: '2026',
    period: 'Sep 2026 – Dec 2026',
    role: 'FE Developer',
    badge: 'Top 100 · MoMo Tech Contest 2026',
    stackSummary: 'React · TypeScript · RESTful APIs · AI Workflows',
    problemSolved:
      'Delivered responsive collaboration interfaces for meeting management, searchable audio transcripts, AI-generated minutes, voice verification, and PDF export — achieving Top 100 at MoMo Tech Contest 2026 (Student Track).',
    description:
      'An AI-powered meeting platform supporting workspace collaboration, audio transcription, and administrative management, featuring role-based dashboards, recurring meeting scheduling, voice verification, and instant PDF minutes export.',
    highlights: [
      'Developed responsive interfaces for meeting management, transcript search, and AI-generated minutes.',
      'Built role-based dashboards and recurring meeting scheduling features.',
      'Integrated RESTful APIs for transcript processing, voice verification, and PDF export.',
      'Achieved Top 100 – MoMo Tech Contest 2026 (Student Track).',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'TanStack React Query',
      'Zustand',
      'RESTful API',
      'React Router',
    ],
    githubUrl: 'https://github.com/stewie1305',
    liveUrl: 'https://icams.mhoang.online/',
    coverImage: '/images/project-icams.jpg',
    bentoSpan: 'col-span-1 md:col-span-7',
  },
  {
    id: 'evelyn-beauty',
    number: '02',
    name: 'Evelyn Beauty Platform',
    subtitle: 'E-Commerce RESTful Backend System & RBAC Architecture',
    category: 'Backend & API',
    year: '2026',
    period: 'May 2026 – July 2026',
    role: 'BE Developer',
    stackSummary: 'Node.js · Express.js · JWT & RBAC · RESTful API',
    problemSolved:
      'Engineered secure RESTful backend services for an e-commerce platform covering JWT authentication, role-based access control, database schema design, product CRUD, and seamless frontend integration.',
    description:
      'A backend system for an e-commerce platform supporting authentication, product management, and administrative operations with structured RESTful architecture and secure role-based access control.',
    highlights: [
      'Developed RESTful APIs for authentication, product management, and user operations.',
      'Implemented JWT authentication and role-based access control.',
      'Designed database schema and CRUD operations.',
      'Built secure backend services following RESTful architecture and collaborated with frontend integration.',
    ],
    techStack: [
      'Node.js',
      'Express.js',
      'RESTful API',
      'JWT Auth',
      'RBAC',
      'MongoDB',
      'SQL Server',
      'MySQL',
    ],
    githubUrl: 'https://github.com/stewie1305',
    coverImage: '/images/project-evelyn.jpg',
    bentoSpan: 'col-span-1 md:col-span-5',
  },
  {
    id: 'juratifact',
    number: '03',
    name: 'Juratifact Marketplace',
    subtitle: 'Location-Based Second-Hand C2C Marketplace Platform',
    category: 'Marketplace & Maps',
    year: '2026',
    period: 'April 2026 – May 2026',
    role: 'FE Developer',
    stackSummary: 'React · TypeScript · Vietmap GL JS · React Query',
    problemSolved:
      'Enabled buyers and sellers to discover nearby second-hand items through interactive Vietmap GL JS mapping, cached TanStack React Query lifecycles, Zustand global state, and protected JWT auth routes.',
    description:
      'A web-based C2C marketplace that enables users to buy and sell second-hand items, featuring location-based search, interactive map exploration, optimized API caching, and validated listing & authentication forms.',
    highlights: [
      'Developed interactive map features and location-based search using Vietmap GL JS.',
      'Optimized API communication with TanStack React Query for efficient data fetching and caching.',
      'Implemented JWT authentication, form validation, and global state management using Zustand.',
      'Built reusable UI components and protected routes for authenticated users.',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Vietmap GL JS',
      'TanStack React Query',
      'Zustand',
      'React Hook Form',
      'Zod',
      'Tailwind CSS',
      'JWT Auth',
    ],
    githubUrl: 'https://github.com/stewie1305',
    liveUrl: 'https://juratifact.mhoang.online/',
    coverImage: '/images/project-juratifact.jpg',
    bentoSpan: 'col-span-1 md:col-span-12',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)'],
  },
  {
    category: 'State Management',
    skills: ['Zustand', 'TanStack React Query'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'RESTful API'],
  },
  {
    category: 'Database',
    skills: ['SQL Server', 'MySQL', 'MongoDB'],
  },
  {
    category: 'UI/UX',
    skills: ['Tailwind CSS', 'shadcn/ui', 'Responsive Design'],
  },
  {
    category: 'Maps & Visualization',
    skills: ['Vietmap GL JS'],
  },
  {
    category: 'Architecture',
    skills: ['Component-based Architecture', 'Reusable UI'],
  },
  {
    category: 'Forms & Validation',
    skills: ['React Hook Form', 'Zod'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'Axios', 'Vite', 'React Router', 'Antigravity', 'Copilot'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'fpt-university',
    period: '2023 – 2026',
    title: 'Bachelor of Information Systems',
    organization: 'FPT University · Ho Chi Minh City · GPA: 3.0/4.0',
    type: 'Education',
    highlights: [
      'Majoring in Information Systems (GPA: 3.0/4.0) with hands-on focus on full-stack web application development.',
      'Built academic and real-world platforms spanning React, TypeScript, Node.js, Express.js, SQL Server, MySQL, and MongoDB.',
      'English proficiency verified with IELTS 6.0 for international engineering documentation and team collaboration.',
    ],
  },
  {
    id: 'exp-icams',
    period: 'Sep 2026 – Dec 2026',
    title: 'ICAMS – AI Meeting Minutes System',
    organization: 'FE Developer · Top 100 MoMo Tech Contest 2026 (Student Track)',
    type: 'AI & Collaboration',
    highlights: [
      'Developed responsive interfaces for meeting management, transcript search, and AI-generated minutes.',
      'Built role-based dashboards and recurring meeting scheduling features.',
      'Integrated RESTful APIs for transcript processing, voice verification, and PDF export.',
      'Achieved Top 100 – MoMo Tech Contest 2026 (Student Track).',
    ],
  },
  {
    id: 'exp-evelyn',
    period: 'May 2026 – July 2026',
    title: 'Evelyn Beauty – E-commerce Platform',
    organization: 'BE Developer · Node.js & Express.js RESTful Backend',
    type: 'Backend & API',
    highlights: [
      'Developed RESTful APIs for authentication, product management, and user operations.',
      'Implemented JWT authentication and role-based access control (RBAC).',
      'Designed database schema and CRUD operations, collaborating seamlessly with frontend integration.',
    ],
  },
  {
    id: 'exp-juratifact',
    period: 'April 2026 – May 2026',
    title: 'Juratifact Second-hand Marketplace Platform',
    organization: 'FE Developer · Location-Based C2C Web Application',
    type: 'Marketplace & Maps',
    highlights: [
      'Developed interactive map features and location-based search using Vietmap GL JS.',
      'Optimized API communication with TanStack React Query for efficient data fetching and caching.',
      'Implemented JWT authentication, form validation, Zustand global state, and protected routes.',
    ],
  },
];
