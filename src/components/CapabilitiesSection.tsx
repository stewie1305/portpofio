import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { FlowingMenu, type FlowingMenuItem } from './FlowingMenu';
import { Magnetic } from './Magnetic';
import { StaggerContainer, FadeInUpItem } from './StaggerFadeInUp';

interface CapabilitiesSectionProps {
  onSelectProject?: (project: ProjectItem) => void;
  onOpenContact?: () => void;
  isDark?: boolean;
}

interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  italicWord: string;
  tag: string;
  summary: string;
  deliverables: string[];
  featuredProjectId: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'frontend-core',
    number: '01',
    title: 'Modern React &',
    italicWord: 'TypeScript',
    tag: 'React.js · TypeScript · ES6+ · Vite · React Router',
    summary:
      'Building responsive, maintainable web applications with component-based architecture, role-based dashboards, and seamless multi-route workflows.',
    deliverables: [
      'Component-based architecture & reusable UI',
      'Role-based dashboards & meeting workflows',
      'Transcript search, voice verification & PDF export',
      'Clean Git workflows & team collaboration',
    ],
    featuredProjectId: 'icams',
  },
  {
    id: 'backend-db',
    number: '02',
    title: 'Backend APIs &',
    italicWord: 'Databases',
    tag: 'Node.js · Express.js · RESTful API · SQL Server · MySQL · MongoDB',
    summary:
      'Designing secure RESTful backend services, normalized database schemas, JWT authentication, and role-based access control ready for frontend integration.',
    deliverables: [
      'RESTful APIs with Node.js & Express.js',
      'JWT authentication & role-based access control',
      'Database schema design & CRUD operations',
      'SQL Server, MySQL & MongoDB integration',
    ],
    featuredProjectId: 'evelyn-beauty',
  },
  {
    id: 'state-maps',
    number: '03',
    title: 'State, Caching &',
    italicWord: 'Maps',
    tag: 'Zustand · TanStack React Query · Vietmap GL JS · Protected Routes',
    summary:
      'Architecting predictable global state alongside cached API queries and interactive vector maps to deliver fluid, low-latency discovery experiences.',
    deliverables: [
      'TanStack React Query data fetching & caching',
      'Zustand global state & auth lifecycle',
      'Vietmap GL JS interactive location search',
      'Protected routes & Axios API orchestration',
    ],
    featuredProjectId: 'juratifact',
  },
  {
    id: 'ui-forms',
    number: '04',
    title: 'Responsive UI &',
    italicWord: 'Validation',
    tag: 'Tailwind CSS · shadcn/ui · React Hook Form · Zod',
    summary:
      'Crafting responsive user interfaces and role-based dashboards backed by reusable React components, protected routes, and type-safe schema validation.',
    deliverables: [
      'Tailwind CSS & shadcn/ui component systems',
      'Reusable UI patterns & protected routes',
      'React Hook Form + Zod schema validation',
      'Responsive dashboards across mobile & desktop',
    ],
    featuredProjectId: 'juratifact',
  },
];

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onSelectProject,
  onOpenContact,
  isDark = true,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const menuItems = useMemo<FlowingMenuItem[]>(
    () =>
      CAPABILITIES.map((cap) => {
        const linked =
          PROJECTS.find((p) => p.id === cap.featuredProjectId) || PROJECTS[0];
        return {
          id: cap.id,
          text: cap.title,
          italicWord: cap.italicWord,
          marquee: `${cap.number} · ${cap.title}`,
          meta: cap.tag,
          image: linked.coverImage,
        };
      }),
    []
  );

  return (
    <section
      id="expertise"
      tabIndex={-1}
      aria-label="Capabilities and Full-stack Engineering Focus"
      className="bg-transparent py-24 md:py-36 relative focus:outline-none"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-12 lg:px-16">
        <StaggerContainer
          staggerDelay={0.1}
          viewportMargin="-24px 0px -24px 0px"
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16"
        >
          <div className="space-y-3">
            <FadeInUpItem className="flex items-center gap-3 mb-1">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs font-mono text-muted uppercase tracking-[0.3em]">
                03 / Capabilities &amp; Full-stack Craft
              </span>
            </FadeInUpItem>
            <FadeInUpItem
              as="h2"
              className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-text-primary leading-[0.95] max-w-2xl"
            >
              How I build <span className="font-display italic">scalable</span>{' '}
              web apps
            </FadeInUpItem>
          </div>

          {onOpenContact && (
            <FadeInUpItem className="self-start md:self-auto">
              <Magnetic strength={0.38}>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="group relative rounded-full p-[1.5px] transition-transform duration-300 hover:scale-105 cursor-pointer"
                >
                  <span className="absolute inset-0 rounded-full accent-gradient" />
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3 text-xs font-medium text-text-primary whitespace-nowrap shrink-0">
                    <span>Discuss an opportunity</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-accent-ink" />
                  </span>
                </button>
              </Magnetic>
            </FadeInUpItem>
          )}
        </StaggerContainer>

        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-b border-stroke"
        >
          <FlowingMenu
            items={menuItems}
            speed={52}
            stretch={0.6}
            magnet={0.22}
            followCursor={0.35}
            textColor={isDark ? '#f5f5f5' : '#0d0d11'}
            bgColor="transparent"
            marqueeBgColor={isDark ? '#dce8f5' : '#111622'}
            marqueeTextColor={isDark ? '#0a0d12' : '#f5f5f5'}
            borderColor="hsl(var(--stroke))"
            direction="alternate"
            duration={0.5}
            bandInset={6}
            bandRadius={14}
            carryContent={activeIndex < 0}
            dividers
            dimInactive
            align="left"
            showIndex
            accordionIcon
            imageShape="rounded"
            intro
            activeIndex={activeIndex}
            onItemClick={(_, idx) =>
              setActiveIndex((prev) => (prev === idx ? -1 : idx))
            }
            renderExpanded={(_, idx, isExpanded, panelId) => {
              const cap = CAPABILITIES[idx];
              if (!cap) return null;
              const linkedProject =
                PROJECTS.find((p) => p.id === cap.featuredProjectId) || PROJECTS[0];

              return (
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key={cap.id}
                      id={panelId}
                      role="region"
                      aria-label={`${cap.title} ${cap.italicWord} details`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                        transition: {
                          height: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.28, delay: 0.06, ease: 'easeOut' },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.18, ease: 'easeIn' },
                        },
                      }}
                      className="flowing-menu__panel overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -8 }}
                        animate={{
                          y: 0,
                          transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
                        }}
                        exit={{ y: -4, transition: { duration: 0.2, ease: 'easeIn' } }}
                        className="px-4 sm:px-7 pb-8 pt-2 border-t border-stroke/40 bg-surface/25"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center pt-5">
                          <div className="lg:col-span-7 space-y-4">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted min-[960px]:hidden">
                              <span>{cap.tag}</span>
                            </div>

                            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
                              {cap.summary}
                            </p>

                            <div>
                              <div className="text-xs font-mono text-accent-ink mb-2">
                                Core Practices
                              </div>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-text-primary/90">
                                {cap.deliverables.map((del, dIdx) => (
                                  <React.Fragment key={del}>
                                    {dIdx > 0 && (
                                      <span className="text-stroke" aria-hidden="true">
                                        ·
                                      </span>
                                    )}
                                    <span>{del}</span>
                                  </React.Fragment>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="lg:col-span-5">
                            <button
                              type="button"
                              aria-label={`Inspect featured project: ${linkedProject.name}`}
                              onClick={() => onSelectProject?.(linkedProject)}
                              className="w-full text-left group/card rounded-2xl bg-surface border border-stroke hover:border-[#89AACC]/60 focus-visible:border-[#89AACC] p-4 flex items-center gap-4 cursor-pointer transition-all"
                            >
                              <div className="w-24 h-20 rounded-xl overflow-hidden bg-bg border border-stroke shrink-0 relative">
                                <img
                                  src={linkedProject.coverImage}
                                  alt={linkedProject.name}
                                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className="text-[11px] font-mono text-accent-ink block">
                                  Applied Project · {linkedProject.period}
                                </span>
                                <h3 className="text-lg font-display italic text-text-primary truncate">
                                  {linkedProject.name}
                                </h3>
                                <span className="inline-flex items-center gap-1 text-xs text-muted group-hover/card:text-text-primary transition-colors mt-1">
                                  <span>Inspect Case Study</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-accent-ink" />
                                </span>
                              </div>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              );
            }}
            ariaLabel="Full-stack Engineering Capabilities"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
