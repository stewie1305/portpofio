import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { flushSync } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { LoadingScreen } from './components/LoadingScreen';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionGlowDivider } from './components/SectionGlowDivider';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { BackToTopButton } from './components/BackToTopButton';
import { PROJECTS, type ProjectItem } from './data/portfolioData';

const ThemeModePill = memo(function ThemeModePill({ isDark }: { isDark: boolean }) {
  const isFirstRender = useRef(true);
  const [visibleKey, setVisibleKey] = useState<number | null>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const id = Date.now();
    setVisibleKey(id);
    const timer = window.setTimeout(() => {
      setVisibleKey((prev) => (prev === id ? null : prev));
    }, 680);
    return () => window.clearTimeout(timer);
  }, [isDark]);

  return (
    <AnimatePresence>
      {visibleKey !== null && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[140] pointer-events-none flex justify-center">
          <motion.div
            key={visibleKey}
            initial={{ opacity: 0, y: -10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              backgroundColor: isDark ? '#0e1117' : '#ffffff',
              borderColor: isDark
                ? 'rgba(137, 170, 204, 0.42)'
                : 'rgba(53, 114, 176, 0.35)',
              color: isDark ? '#f5f5f5' : '#0d0d11',
            }}
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 shadow-lg will-change-transform"
          >
            <span
              className="flex items-center justify-center w-4 h-4 rounded-full"
              style={{
                backgroundColor: isDark
                  ? 'rgba(137, 170, 204, 0.16)'
                  : 'rgba(53, 114, 176, 0.12)',
                color: isDark ? '#89AACC' : '#3572B0',
              }}
            >
              {isDark ? <Moon className="w-2.5 h-2.5" /> : <Sun className="w-2.5 h-2.5" />}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
              {isDark ? 'Obsidian Rift · Dark Mode' : 'Solar Ivory · Light Mode'}
            </span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});

const sectionContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.04,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

const dividerItemVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.985, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
    transitionEnd: { filter: 'none', transform: 'none' },
  },
};

const sectionItemVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
    transitionEnd: { filter: 'none', transform: 'none' },
  },
};

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const cleanupTimerRef = useRef<number | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() => {
    if (typeof window === 'undefined') return null;
    const projectId = new URLSearchParams(window.location.search).get('project');
    if (!projectId) return null;
    return PROJECTS.find((p) => p.id === projectId) || null;
  });

  const handleOpenContact = useCallback(() => setIsContactOpen(true), []);
  const handleCloseContact = useCallback(() => setIsContactOpen(false), []);
  const handleOpenResume = useCallback(() => setIsResumeOpen(true), []);
  const handleCloseResume = useCallback(() => setIsResumeOpen(false), []);
  const handleOpenCommand = useCallback(() => setIsCommandOpen(true), []);
  const handleCloseCommand = useCallback(() => setIsCommandOpen(false), []);
  const handleSelectProject = useCallback(
    (project: ProjectItem | null) => setSelectedProject(project),
    []
  );

  useEffect(() => {
    const defaultTitle =
      'Nguyen Minh Hoang — Full-stack Developer | React, TypeScript & Node.js Portfolio';
    const url = new URL(window.location.href);

    if (selectedProject) {
      document.title = `${selectedProject.name} — Case Study | Nguyen Minh Hoang`;
      if (url.searchParams.get('project') !== selectedProject.id) {
        url.searchParams.set('project', selectedProject.id);
        window.history.replaceState({}, '', url.toString());
      }
    } else {
      document.title = defaultTitle;
      if (url.searchParams.has('project')) {
        url.searchParams.delete('project');
        window.history.replaceState({}, '', url.toString());
      }
    }
  }, [selectedProject]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const handleToggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLElement>) => {
      const nextDark = !isDark;
      const root = document.documentElement;

      let x = typeof window !== 'undefined' ? window.innerWidth / 2 : 600;
      let y = 36;

      const targetEl =
        e?.currentTarget ||
        (typeof document !== 'undefined'
          ? (document.querySelector('[data-theme-toggle="true"]') as HTMLElement | null)
          : null);

      if (targetEl && typeof targetEl.getBoundingClientRect === 'function') {
        const rect = targetEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          x = rect.left + rect.width / 2;
          y = rect.top + rect.height / 2;
        }
      }

      const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
      const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
      const maxRadius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));

      if (cleanupTimerRef.current) window.clearTimeout(cleanupTimerRef.current);

      const applyTheme = () => {
        if (nextDark) root.classList.add('dark');
        else root.classList.remove('dark');
        setIsDark(nextDark);
      };

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      };

      if (
        !prefersReducedMotion &&
        typeof docWithVT.startViewTransition === 'function'
      ) {
        root.classList.add('vt-switching');
        try {
          const transition = docWithVT.startViewTransition(() => {
            flushSync(() => {
              applyTheme();
            });
          });

          transition.ready
            .then(() => {
              root.animate(
                {
                  clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${Math.ceil(maxRadius)}px at ${x}px ${y}px)`,
                  ],
                },
                {
                  duration: 520,
                  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  pseudoElement: '::view-transition-new(root)',
                }
              );
            })
            .catch(() => {});

          transition.finished
            .finally(() => {
              root.classList.remove('vt-switching');
            })
            .catch(() => {});
        } catch {
          root.classList.remove('vt-switching');
          applyTheme();
        }
      } else {
        root.classList.add('vt-fallback');
        applyTheme();
        cleanupTimerRef.current = window.setTimeout(() => {
          root.classList.remove('vt-fallback');
        }, 420);
      }
    },
    [isDark]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isScrollPaused =
    isLoading ||
    isContactOpen ||
    isResumeOpen ||
    isCommandOpen ||
    !!selectedProject;

  return (
    <SmoothScrollProvider paused={isScrollPaused}>
      <div className="min-h-screen w-full bg-bg text-text-primary font-body relative overflow-x-clip">
        <ThemeModePill isDark={isDark} />
        <ScrollProgressBar />
        <BackToTopButton />

        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

        <HeroSection
          onOpenContact={handleOpenContact}
          onOpenResume={handleOpenResume}
          onOpenCommand={handleOpenCommand}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />

        <main className="relative">
          <div className="relative z-10">
            {/* 01 / Selected Works */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={sectionContainerVariants}
            >
              <motion.div variants={dividerItemVariants}>
                <SectionGlowDivider label="01 · Works" />
              </motion.div>
              <motion.div variants={sectionItemVariants}>
                <ProjectsSection onSelectProject={handleSelectProject} />
              </motion.div>
            </motion.div>

            {/* 02 / Tech Stack */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={sectionContainerVariants}
            >
              <motion.div variants={dividerItemVariants}>
                <SectionGlowDivider label="02 · Stack" />
              </motion.div>
              <motion.div variants={sectionItemVariants}>
                <TechStackSection
                  onSelectProject={handleSelectProject}
                  isDark={isDark}
                />
              </motion.div>
            </motion.div>

            {/* 03 / Capabilities */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={sectionContainerVariants}
            >
              <motion.div variants={dividerItemVariants}>
                <SectionGlowDivider label="03 · Capabilities" />
              </motion.div>
              <motion.div variants={sectionItemVariants}>
                <CapabilitiesSection
                  onSelectProject={handleSelectProject}
                  onOpenContact={handleOpenContact}
                  isDark={isDark}
                />
              </motion.div>
            </motion.div>

            {/* 04 / Profile & Milestones */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={sectionContainerVariants}
            >
              <motion.div variants={dividerItemVariants}>
                <SectionGlowDivider label="04 · Profile" />
              </motion.div>
              <motion.div variants={sectionItemVariants}>
                <AboutSection
                  onOpenResume={handleOpenResume}
                  onOpenContact={handleOpenContact}
                />
              </motion.div>
            </motion.div>
          </div>
        </main>

        {/* 05 / Contact & Footer */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionContainerVariants}
        >
          <motion.div variants={dividerItemVariants}>
            <SectionGlowDivider label="05 · Connect" />
          </motion.div>
          <motion.div variants={sectionItemVariants}>
            <Footer
              onOpenContact={handleOpenContact}
              onOpenResume={handleOpenResume}
            />
          </motion.div>
        </motion.div>

        {/* Modals */}
        <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenContact={handleOpenContact}
        />
        <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
        <CommandPalette
          isOpen={isCommandOpen}
          onClose={handleCloseCommand}
          onOpenContact={handleOpenContact}
          onOpenResume={handleOpenResume}
          onSelectProject={handleSelectProject}
        />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
