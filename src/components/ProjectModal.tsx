import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  ExternalLink,
  Check,
  Share2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenContact?: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenContact,
}) => {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [fitContain, setFitContain] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const shareTimerRef = useRef<number | null>(null);

  if (project && project.id !== activeProjectId) {
    setActiveProjectId(project.id);
    setFitContain(false);
    setShareCopied(false);
  }

  useEffect(() => {
    return () => {
      if (shareTimerRef.current) {
        window.clearTimeout(shareTimerRef.current);
      }
    };
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const copyTextToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch {
      // Fallback below
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleShareProject = () => {
    copyTextToClipboard(window.location.href);
    if (shareTimerRef.current) window.clearTimeout(shareTimerRef.current);
    setShareCopied(true);
    shareTimerRef.current = window.setTimeout(() => setShareCopied(false), 2400);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
        >
          <AnimatePresence>
            {shareCopied && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: -16, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                onClick={(e) => e.stopPropagation()}
                className="fixed top-6 left-1/2 -translate-x-1/2 z-[120] inline-flex items-center gap-2 rounded-full border border-[#89AACC]/60 bg-surface/95 backdrop-blur-xl px-4 py-2 text-xs font-medium text-text-primary shadow-xl"
              >
                <Check className="w-3.5 h-3.5 text-accent-ink" />
                <span>Case study link copied!</span>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} Case Study`}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl border border-stroke bg-surface text-text-primary p-6 sm:p-10 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                  {project.number} · {project.category} · {project.period}
                  {project.badge ? ` · ${project.badge}` : ''}
                </p>
                <h3 className="mt-1 text-3xl sm:text-5xl font-display italic tracking-tight text-text-primary">
                  {project.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-1">
                  {project.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleShareProject}
                  aria-label={`Copy direct link to ${project.name}`}
                  className={`h-10 px-3.5 rounded-full border inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                    shareCopied
                      ? 'border-[#89AACC] bg-[#89AACC]/15 text-accent-ink'
                      : 'border-stroke bg-bg text-muted hover:text-text-primary hover:border-[#89AACC]'
                  }`}
                >
                  {shareCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent-ink" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  autoFocus
                  onClick={onClose}
                  aria-label="Close project preview"
                  className="w-10 h-10 rounded-full border border-stroke bg-bg flex items-center justify-center text-muted hover:text-text-primary hover:border-[#89AACC] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Visual Preview Stage */}
            <div className="mb-8 relative w-full h-[240px] sm:h-[380px] rounded-2xl overflow-hidden border border-stroke bg-bg">
              <img
                src={project.coverImage}
                alt={`${project.name} interface preview`}
                className={`w-full h-full transition-all duration-300 ${
                  fitContain ? 'object-contain p-3' : 'object-cover object-top'
                }`}
              />
              <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-mono text-white/90">
                  {project.id === 'icams' || project.id === 'juratifact'
                    ? 'Live Interface Preview'
                    : 'Interface Concept Preview'}{' '}
                  · {project.stackSummary}
                </span>
                <button
                  type="button"
                  onClick={() => setFitContain((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/15 hover:border-[#89AACC]/60 px-2.5 py-1 text-[11px] font-mono text-white/90 transition-colors cursor-pointer"
                >
                  {fitContain ? (
                    <>
                      <Minimize2 className="w-3 h-3 text-[#89AACC]" />
                      <span className="hidden sm:inline">Fill</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3 h-3 text-[#89AACC]" />
                      <span className="hidden sm:inline">Fit Screen</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="py-6 border-t border-stroke grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent-ink mb-2">
                  Overview
                </p>
                <p className="text-sm text-text-primary/90 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent-ink mb-2">
                  Key Engineering Highlights
                </p>
                <ul className="space-y-2 text-sm text-muted leading-relaxed">
                  {project.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="text-accent-ink mt-0.5">—</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Project Stats */}
            <div className="py-6 border-t border-stroke">
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-4">
                Project Metadata
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                <div className="sm:col-span-3">
                  <span className="text-xs text-muted block mb-1">Role</span>
                  <span className="text-sm font-medium text-text-primary">
                    {project.role}
                  </span>
                </div>

                <div className="sm:col-span-3">
                  <span className="text-xs text-muted block mb-1">Timeline</span>
                  <span className="text-sm font-medium text-text-primary">
                    {project.period}
                  </span>
                </div>

                <div className="sm:col-span-6">
                  <span className="text-xs text-muted block mb-1">Tech Stack</span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-text-primary">
                    {project.techStack.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {idx < project.techStack.length - 1 && (
                          <span className="text-muted">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-4 border-t border-stroke">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-text-primary text-bg hover:opacity-90 px-5 py-2.5 text-xs font-medium inline-flex items-center gap-1.5 transition-opacity"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Visit Live Platform</span>
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-bg border border-stroke hover:border-[#89AACC] text-text-primary px-5 py-2.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <SiGithub className="w-3.5 h-3.5" />
                  <span>View GitHub Profile (@stewie1305)</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact?.();
                }}
                className="rounded-full bg-bg border border-stroke hover:border-[#89AACC] text-accent-ink px-5 py-2.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Discuss This Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
