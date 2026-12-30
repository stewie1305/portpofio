import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Component,
  Cpu,
  Database,
  FileCheck2,
  MapPin,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import {
  SiAxios,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiReactrouter,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiZod,
} from 'react-icons/si';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { LogoLoop, type LogoLoopItem } from './LogoLoop';
import { StaggerContainer, FadeInUpItem } from './StaggerFadeInUp';

interface TechStackSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  isDark?: boolean;
}

type TechDiscipline =
  | 'Frontend & State'
  | 'Backend & Databases'
  | 'UI/UX & Forms'
  | 'Maps & Architecture'
  | 'Tools & Workflow';

export interface TechDetailItem {
  id: string;
  name: string;
  category: TechDiscipline;
  level: string;
  experience: string;
  usageSummary: string;
  projectIds: string[];
  featured?: boolean;
}

const TECH_ITEMS: TechDetailItem[] = [
  // Frontend & State
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend & State',
    level: 'Core Frontend',
    experience: 'SPA & Component Systems',
    usageSummary:
      'Built modular web applications, AI meeting collaboration workspaces, and interactive C2C marketplace interfaces across ICAMS and Juratifact.',
    projectIds: ['icams', 'juratifact'],
    featured: true,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend & State',
    level: 'Core Language',
    experience: 'Type-Safe Engineering',
    usageSummary:
      'Strict interfaces for API payloads, RBAC permission boundaries, Zustand stores, and schema-inferred React Hook Form inputs.',
    projectIds: ['icams', 'juratifact'],
    featured: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'Frontend & State',
    level: 'Core Foundation',
    experience: 'Full-stack Runtime',
    usageSummary:
      'Asynchronous API orchestration, clean immutable collection transforms, and modern browser/server runtimes powering frontend and backend workflows.',
    projectIds: ['icams', 'evelyn-beauty', 'juratifact'],
  },
  {
    id: 'tanstack-query',
    name: 'TanStack React Query',
    category: 'Frontend & State',
    level: 'Server State',
    experience: 'Fetching & Caching',
    usageSummary:
      'Structured query keys, caching strategies, and stale-while-revalidate updates to optimize API communication in Juratifact and ICAMS.',
    projectIds: ['icams', 'juratifact'],
    featured: true,
  },
  {
    id: 'zustand',
    name: 'Zustand',
    category: 'Frontend & State',
    level: 'Global State',
    experience: 'Lightweight Stores',
    usageSummary:
      'Predictable global client state for JWT authentication sessions in Juratifact and collaborative meeting workspace state in ICAMS.',
    projectIds: ['icams', 'juratifact'],
    featured: true,
  },

  // Backend & Databases
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend & Databases',
    level: 'Core Backend',
    experience: 'Server-Side Runtime',
    usageSummary:
      'Built secure e-commerce backend services in Evelyn Beauty handling authentication, product management, user operations, and frontend API integration.',
    projectIds: ['evelyn-beauty'],
    featured: true,
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'Backend & Databases',
    level: 'Web Framework',
    experience: 'RESTful Routing & Middleware',
    usageSummary:
      'Structured RESTful routes, JWT verification middleware, role-based access control, and CRUD controllers for Evelyn Beauty.',
    projectIds: ['evelyn-beauty'],
    featured: true,
  },
  {
    id: 'restful-api',
    name: 'RESTful API',
    category: 'Backend & Databases',
    level: 'API Architecture',
    experience: 'Design & Integration',
    usageSummary:
      'Designed secure REST endpoints on the backend (Evelyn Beauty) and integrated transcript processing, voice verification, PDF export, and marketplace APIs on the frontend.',
    projectIds: ['icams', 'evelyn-beauty', 'juratifact'],
    featured: true,
  },
  {
    id: 'sql-server',
    name: 'SQL Server',
    category: 'Backend & Databases',
    level: 'Relational DB',
    experience: 'Schema & Queries',
    usageSummary:
      'Relational schema design, normalized entities, constraints, and CRUD operations supporting information systems and transactional web platforms.',
    projectIds: ['evelyn-beauty'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Backend & Databases',
    level: 'Relational DB',
    experience: 'Structured Data Modeling',
    usageSummary:
      'Relational table design, indexing, and structured query workflows for e-commerce catalog, user accounts, and order management.',
    projectIds: ['evelyn-beauty'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Backend & Databases',
    level: 'NoSQL DB',
    experience: 'Document Modeling',
    usageSummary:
      'Flexible document schemas and CRUD pipelines integrated with Node.js and Express.js backend services.',
    projectIds: ['evelyn-beauty'],
    featured: true,
  },

  // UI/UX & Forms
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'UI/UX & Forms',
    level: 'Styling System',
    experience: 'Responsive Design',
    usageSummary:
      'Utility-first responsive layouts, consistent spacing scales, and adaptive interfaces across meeting dashboards and location-based marketplaces.',
    projectIds: ['icams', 'juratifact'],
    featured: true,
  },
  {
    id: 'shadcn',
    name: 'shadcn/ui',
    category: 'UI/UX & Forms',
    level: 'UI Primitives',
    experience: 'Accessible Components',
    usageSummary:
      'Composable accessible dialogs, tables, dropdowns, and form controls customized for ICAMS dashboards and Juratifact marketplace UI.',
    projectIds: ['icams', 'juratifact'],
    featured: true,
  },
  {
    id: 'react-hook-form',
    name: 'React Hook Form',
    category: 'UI/UX & Forms',
    level: 'Form Architecture',
    experience: 'Performant Inputs',
    usageSummary:
      'Uncontrolled, minimal-rerender form flows for marketplace item listings, recurring meeting scheduling, and JWT authentication.',
    projectIds: ['icams', 'juratifact'],
  },
  {
    id: 'zod',
    name: 'Zod',
    category: 'UI/UX & Forms',
    level: 'Schema Validation',
    experience: 'Runtime + Static Types',
    usageSummary:
      'Declarative validation schemas paired with React Hook Form to guarantee clean user input and type-safe form submission payloads.',
    projectIds: ['icams', 'juratifact'],
  },

  // Maps & Architecture
  {
    id: 'vietmap',
    name: 'Vietmap GL JS',
    category: 'Maps & Architecture',
    level: 'Maps & Visualization',
    experience: 'Location-Based Search',
    usageSummary:
      'Interactive map rendering, user geolocation display, and location-based second-hand item discovery in the Juratifact Marketplace platform.',
    projectIds: ['juratifact'],
    featured: true,
  },
  {
    id: 'component-architecture',
    name: 'Component-Based Architecture',
    category: 'Maps & Architecture',
    level: 'Architecture',
    experience: 'Reusable UI',
    usageSummary:
      'Feature-oriented folder structure, composable UI primitives, and clean separation between server state and presentational components.',
    projectIds: ['icams', 'juratifact'],
  },
  {
    id: 'jwt-rbac',
    name: 'JWT Auth & RBAC Flows',
    category: 'Maps & Architecture',
    level: 'Access Control',
    experience: 'End-to-End Security',
    usageSummary:
      'Server-side JWT signing and role guards in Express.js (Evelyn Beauty) paired with protected routes and role-based dashboards on the frontend (ICAMS, Juratifact).',
    projectIds: ['icams', 'evelyn-beauty', 'juratifact'],
    featured: true,
  },

  // Tools & Workflow
  {
    id: 'vite',
    name: 'Vite',
    category: 'Tools & Workflow',
    level: 'Build Tooling',
    experience: 'Fast HMR & Bundling',
    usageSummary:
      'Modern TypeScript + React development server and optimized production bundling across frontend projects.',
    projectIds: ['icams', 'juratifact'],
  },
  {
    id: 'react-router',
    name: 'React Router',
    category: 'Tools & Workflow',
    level: 'Client Routing',
    experience: 'Nested & Protected Routes',
    usageSummary:
      'Multi-view meeting workspace navigation and protected routes for authenticated marketplace users and admins.',
    projectIds: ['icams', 'juratifact'],
  },
  {
    id: 'axios',
    name: 'Axios',
    category: 'Tools & Workflow',
    level: 'HTTP Client',
    experience: 'RESTful API Integration',
    usageSummary:
      'Configured API instances, JWT bearer interceptors, and structured REST requests across ICAMS and Juratifact.',
    projectIds: ['icams', 'juratifact'],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'Tools & Workflow',
    level: 'Version Control',
    experience: 'Collaborative Workflows',
    usageSummary:
      'Branching, pull request reviews, and repository management across solo and cross-functional frontend/backend team projects.',
    projectIds: ['icams', 'evelyn-beauty', 'juratifact'],
  },
  {
    id: 'ai-tools',
    name: 'Antigravity & GitHub Copilot',
    category: 'Tools & Workflow',
    level: 'AI-Assisted Dev',
    experience: 'Modern Productivity',
    usageSummary:
      'Leveraging AI coding assistants thoughtfully to accelerate boilerplate scaffolding, refactoring, and UI/API iteration while keeping code clean and reviewable.',
    projectIds: ['icams', 'evelyn-beauty', 'juratifact'],
  },
];

const DISCIPLINES: TechDiscipline[] = [
  'Frontend & State',
  'Backend & Databases',
  'UI/UX & Forms',
  'Maps & Architecture',
  'Tools & Workflow',
];

const FILTER_TABS = [
  'Core Stack',
  'Frontend & State',
  'Backend & Databases',
  'UI/UX & Forms',
  'Maps & Architecture',
  'Tools & Workflow',
  'All Tools',
] as const;

const renderTechBrandIcon = (id: string, className = 'w-5 h-5') => {
  switch (id) {
    case 'react':
      return <SiReact className={className} />;
    case 'typescript':
      return <SiTypescript className={className} />;
    case 'javascript':
      return <SiJavascript className={className} />;
    case 'tanstack-query':
      return <SiReactquery className={className} />;
    case 'zustand':
      return <Database className={className} />;
    case 'nodejs':
      return <SiNodedotjs className={className} />;
    case 'expressjs':
      return <SiExpress className={className} />;
    case 'restful-api':
      return <Server className={className} />;
    case 'sql-server':
      return <Database className={className} />;
    case 'mysql':
      return <SiMysql className={className} />;
    case 'mongodb':
      return <SiMongodb className={className} />;
    case 'tailwind':
      return <SiTailwindcss className={className} />;
    case 'shadcn':
      return <SiShadcnui className={className} />;
    case 'react-hook-form':
      return <SiReacthookform className={className} />;
    case 'zod':
      return <SiZod className={className} />;
    case 'vietmap':
      return <MapPin className={className} />;
    case 'component-architecture':
      return <Component className={className} />;
    case 'jwt-rbac':
      return <ShieldCheck className={className} />;
    case 'vite':
      return <SiVite className={className} />;
    case 'react-router':
      return <SiReactrouter className={className} />;
    case 'axios':
      return <SiAxios className={className} />;
    case 'git':
      return <SiGit className={className} />;
    case 'ai-tools':
      return <Sparkles className={className} />;
    default:
      return <Terminal className={className} />;
  }
};

export const TechStackSection: React.FC<TechStackSectionProps> = ({
  onSelectProject,
  isDark = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Core Stack');
  const [inspectedTech, setInspectedTech] = useState<TechDetailItem | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number; id: string }>({
    x: 0,
    y: 0,
    id: '',
  });

  const categoryRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const techCardRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const techLogos = useMemo<LogoLoopItem[]>(() => {
    const monoHighContrast = isDark ? '#ffffff' : '#0d0d11';
    return [
      { node: <SiReact />, title: 'React.js', href: 'https://react.dev', hoverColor: '#61dafb' },
      { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org', hoverColor: '#3178c6' },
      { node: <SiJavascript />, title: 'JavaScript (ES6+)', href: 'https://developer.mozilla.org', hoverColor: '#f7df1e' },
      { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org', hoverColor: '#339933' },
      { node: <SiExpress />, title: 'Express.js', href: 'https://expressjs.com', hoverColor: monoHighContrast },
      { node: <SiMysql />, title: 'MySQL', href: 'https://www.mysql.com', hoverColor: '#4479a1' },
      { node: <SiMongodb />, title: 'MongoDB', href: 'https://www.mongodb.com', hoverColor: '#47a248' },
      { node: <Database className="w-8 h-8" />, title: 'SQL Server', href: '#tech-stack', hoverColor: '#cc2927' },
      { node: <SiReactquery />, title: 'TanStack Query', href: 'https://tanstack.com/query', hoverColor: '#ff4154' },
      { node: <Database className="w-8 h-8" />, title: 'Zustand', href: 'https://zustand-demo.pmnd.rs', hoverColor: '#89aacc' },
      { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com', hoverColor: '#38bdf8' },
      { node: <SiShadcnui />, title: 'shadcn/ui', href: 'https://ui.shadcn.com', hoverColor: monoHighContrast },
      { node: <MapPin className="w-8 h-8" />, title: 'Vietmap GL JS', href: 'https://maps.vietmap.vn', hoverColor: '#61dca3' },
      { node: <SiReacthookform />, title: 'React Hook Form', href: 'https://react-hook-form.com', hoverColor: '#ec5990' },
      { node: <SiZod />, title: 'Zod', href: 'https://zod.dev', hoverColor: '#3e67b1' },
      { node: <SiVite />, title: 'Vite', href: 'https://vite.dev', hoverColor: '#646cff' },
      { node: <SiReactrouter />, title: 'React Router', href: 'https://reactrouter.com', hoverColor: '#ca4245' },
      { node: <SiAxios />, title: 'Axios', href: 'https://axios-http.com', hoverColor: '#5a29e4' },
      { node: <SiGit />, title: 'Git', href: 'https://git-scm.com', hoverColor: '#f05032' },
      { node: <SiGithub />, title: 'GitHub', href: 'https://github.com/stewie1305', hoverColor: monoHighContrast },
      { node: <SiGithubcopilot />, title: 'Copilot', href: 'https://github.com/features/copilot', hoverColor: monoHighContrast },
      { node: <Cpu className="w-8 h-8" />, title: 'Antigravity', href: '#tech-stack', hoverColor: '#89aacc' },
      { node: <FileCheck2 className="w-8 h-8" />, title: 'Form Validation', href: '#tech-stack', hoverColor: '#61dca3' },
      { node: <Network className="w-8 h-8" />, title: 'RESTful APIs', href: '#tech-stack', hoverColor: '#89aacc' },
    ];
  }, [isDark]);

  const visibleList = useMemo(() => {
    if (selectedCategory === 'Core Stack') {
      return TECH_ITEMS.filter((item) => item.featured);
    }
    if (selectedCategory === 'All Tools') {
      return TECH_ITEMS;
    }
    return TECH_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!inspectedTech) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectedTech(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleList.findIndex((i) => i.id === inspectedTech.id);
        setInspectedTech(visibleList[(idx + 1) % visibleList.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleList.findIndex((i) => i.id === inspectedTech.id);
        setInspectedTech(
          visibleList[(idx - 1 + visibleList.length) % visibleList.length]
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedTech, visibleList]);

  const handleCardMouseMove = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: string
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id,
    });
  };

  const handleCategoryKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = (idx + 1) % FILTER_TABS.length;
      setSelectedCategory(FILTER_TABS[nextIdx]);
      categoryRefs.current[nextIdx]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIdx = (idx - 1 + FILTER_TABS.length) % FILTER_TABS.length;
      setSelectedCategory(FILTER_TABS[prevIdx]);
      categoryRefs.current[prevIdx]?.focus();
    }
  };

  const renderTechCard = (tech: TechDetailItem, idx: number) => {
    const isHovered = mousePos.id === tech.id;
    const isOpen = inspectedTech?.id === tech.id;
    const usedInProjects = PROJECTS.filter((p) => tech.projectIds.includes(p.id));

    return (
      <motion.button
        key={tech.id}
        ref={(el) => {
          techCardRefs.current[idx] = el;
        }}
        type="button"
        aria-label={`${tech.name} (${tech.level}) — used in ${tech.projectIds.length} projects. Click to inspect details.`}
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: 0.45,
          delay: (idx % 3) * 0.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => setInspectedTech(tech)}
        onMouseMove={(e) => handleCardMouseMove(e, tech.id)}
        onMouseLeave={() => setMousePos({ x: 0, y: 0, id: '' })}
        className={`group relative text-left p-6 sm:p-7 rounded-3xl border transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between min-h-[210px] ${
          isOpen
            ? 'bg-surface border-[#89AACC] shadow-xl shadow-[#89AACC]/10'
            : 'bg-surface/75 hover:bg-surface border-stroke hover:border-[#89AACC]/60'
        }`}
      >
        {isHovered && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px transition-opacity duration-300"
            style={{
              background: `radial-gradient(260px circle at ${mousePos.x}px ${mousePos.y}px, rgba(137, 170, 204, 0.16), transparent 75%)`,
            }}
          />
        )}

        <div>
          <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
            <span className="w-11 h-11 rounded-2xl bg-bg/90 border border-stroke group-hover:border-[#89AACC]/50 text-text-primary group-hover:text-accent-ink flex items-center justify-center transition-colors duration-300 shrink-0">
              {renderTechBrandIcon(tech.id, 'w-5 h-5')}
            </span>

            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted group-hover:text-accent-ink transition-colors pt-1">
              <span>Inspect</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <div className="relative z-10 mb-4">
            <div className="text-[11px] font-mono text-accent-ink mb-1">
              {tech.level} · {tech.experience}
            </div>
            <h3 className="text-xl sm:text-2xl font-display italic text-text-primary group-hover:text-accent-ink group-focus-visible:text-accent-ink transition-colors leading-snug mb-2">
              {tech.name}
            </h3>
            <p className="text-xs sm:text-sm text-muted line-clamp-2 leading-relaxed">
              {tech.usageSummary}
            </p>
          </div>
        </div>

        <div className="relative z-10 pt-3.5 border-t border-stroke/80 flex items-center justify-between gap-2 text-[11px] font-mono text-muted">
          <span className="truncate">
            {usedInProjects.map((p) => p.name.split(' ')[0]).join(' · ')}
          </span>
          <span className="text-text-primary/80 shrink-0">
            {tech.projectIds.length}{' '}
            {tech.projectIds.length === 1 ? 'project' : 'projects'}
          </span>
        </div>
      </motion.button>
    );
  };

  const matchedModalProjects = inspectedTech
    ? PROJECTS.filter((p) => inspectedTech.projectIds.includes(p.id))
    : [];

  return (
    <section
      id="tech-stack"
      tabIndex={-1}
      aria-label="Tech Stack and Ecosystem"
      className="bg-transparent py-24 md:py-36 relative overflow-x-clip focus:outline-none"
    >
      {/* Draggable Infinite Tech Stack Ribbon */}
      <motion.div
        initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="border-t border-b border-stroke bg-surface/20 py-5 mb-20"
      >
        <LogoLoop
          logos={techLogos}
          speed={72}
          direction="left"
          logoHeight={34}
          gap={56}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutWidth={0.12}
          labels="hover"
          muted={0.44}
          draggable
          intro
          className="text-text-primary"
          ariaLabel="Full-stack technologies and tools used in Nguyen Minh Hoang's projects"
        />
      </motion.div>

      <div className="max-w-[1240px] mx-auto px-6 md:px-12 lg:px-16">
        <StaggerContainer
          staggerDelay={0.1}
          viewportMargin="-24px 0px -24px 0px"
          className="mb-10 space-y-4"
        >
          <FadeInUpItem className="flex items-center gap-3">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs font-mono text-muted uppercase tracking-[0.3em]">
              02 / Tech Stack &amp; Ecosystem
            </span>
          </FadeInUpItem>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <FadeInUpItem
              as="h2"
              className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-text-primary leading-[0.95]"
            >
              Tools &amp; <span className="font-display italic">technologies</span>{' '}
              I build with
            </FadeInUpItem>

            <FadeInUpItem
              as="p"
              className="text-sm text-muted max-w-md leading-relaxed"
            >
              Browse each frontend, backend, and database discipline below and
              click any card to inspect how it powers my projects.
            </FadeInUpItem>
          </div>
        </StaggerContainer>

        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
          role="group"
          aria-label="Filter technologies by discipline"
          className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-stroke"
        >
          {FILTER_TABS.map((category, idx) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'Core Stack'
                ? TECH_ITEMS.filter((i) => i.featured).length
                : category === 'All Tools'
                  ? TECH_ITEMS.length
                  : TECH_ITEMS.filter((i) => i.category === category).length;

            return (
              <button
                key={category}
                ref={(el) => {
                  categoryRefs.current[idx] = el;
                }}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                onKeyDown={(e) => handleCategoryKeyDown(e, idx)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? 'bg-text-primary text-bg border-text-primary font-medium'
                    : 'bg-surface/60 text-muted border-stroke hover:text-text-primary hover:border-[#89AACC]/50'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? 'text-bg/70' : 'text-muted/80'
                  }`}
                >
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </motion.div>

        {selectedCategory === 'All Tools' ? (
          <div
            className="space-y-14"
            role="list"
            aria-label="All technologies grouped by discipline"
          >
            {DISCIPLINES.map((discipline) => {
              const items = TECH_ITEMS.filter((i) => i.category === discipline);
              return (
                <div key={discipline} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-stroke/70 pb-3">
                    <h4 className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-text-primary">
                      {discipline}
                    </h4>
                    <span className="text-xs font-mono text-muted">
                      {String(items.length).padStart(2, '0')} Tools
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {items.map((tech) => {
                      const globalIdx = TECH_ITEMS.findIndex((t) => t.id === tech.id);
                      return renderTechCard(tech, globalIdx);
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            role="list"
            aria-label={`${selectedCategory} technology stack items`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {visibleList.map((tech, idx) => renderTechCard(tech, idx))}
          </div>
        )}
      </div>

      {/* Technology Inspector Modal */}
      <AnimatePresence>
        {inspectedTech && (
          <motion.div
            key="tech-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${inspectedTech.name} details and related projects`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
            onClick={() => setInspectedTech(null)}
          >
            <motion.div
              key={inspectedTech.id}
              data-lenis-prevent
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl border border-stroke bg-surface text-text-primary p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-stroke">
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-bg border border-[#89AACC]/40 text-accent-ink flex items-center justify-center shrink-0">
                    {renderTechBrandIcon(inspectedTech.id, 'w-6 h-6')}
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">
                      {inspectedTech.category} · {inspectedTech.level}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-display italic text-text-primary mt-0.5">
                      {inspectedTech.name}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setInspectedTech(null)}
                  aria-label="Close technology inspector"
                  className="w-9 h-9 rounded-full border border-stroke bg-bg flex items-center justify-center text-muted hover:text-text-primary hover:border-[#89AACC] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-5 space-y-5">
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {inspectedTech.usageSummary}
                </p>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink mb-3">
                    Applied In Projects ({matchedModalProjects.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedModalProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          setInspectedTech(null);
                          onSelectProject(project);
                        }}
                        className="group text-left rounded-2xl border border-stroke bg-bg hover:border-[#89AACC]/60 p-4 transition-colors cursor-pointer flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] text-accent-ink block">
                            {project.number} · {project.period}
                          </span>
                          <span className="font-display italic text-lg text-text-primary group-hover:text-accent-ink transition-colors block truncate">
                            {project.name}
                          </span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent-ink shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stroke flex items-center justify-between text-xs font-mono text-muted">
                <span>Use ← → keys to browse stack</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous technology"
                    onClick={() => {
                      const idx = visibleList.findIndex((i) => i.id === inspectedTech.id);
                      setInspectedTech(
                        visibleList[(idx - 1 + visibleList.length) % visibleList.length]
                      );
                    }}
                    className="w-8 h-8 rounded-full border border-stroke bg-bg hover:border-[#89AACC] flex items-center justify-center text-text-primary cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next technology"
                    onClick={() => {
                      const idx = visibleList.findIndex((i) => i.id === inspectedTech.id);
                      setInspectedTech(visibleList[(idx + 1) % visibleList.length]);
                    }}
                    className="w-8 h-8 rounded-full border border-stroke bg-bg hover:border-[#89AACC] flex items-center justify-center text-text-primary cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
