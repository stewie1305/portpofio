import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Printer,
  Check,
  ExternalLink,
  Mail,
  MapPin,
  GraduationCap,
  Phone,
  Languages,
} from 'lucide-react';
import {
  PROFILE_DATA,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { downloadResumePdf } from '../utils/generateResumePdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [pdfSaved, setPdfSaved] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    downloadResumePdf();
    setPdfSaved(true);
    window.setTimeout(() => setPdfSaved(false), 2600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="printable-resume-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            id="printable-resume-sheet"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Nguyen Minh Hoang Resume"
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl border border-stroke bg-surface p-6 sm:p-10 text-text-primary max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-stroke">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-accent-ink">
                  Curriculum Vitae · Interactive Resume
                </span>
                <h2 className="text-3xl sm:text-5xl font-display italic tracking-tight mt-1">
                  {PROFILE_DATA.fullName}
                </h2>
                <p className="text-sm sm:text-base text-muted mt-0.5">
                  {PROFILE_DATA.title}
                </p>
              </div>

              <div data-print-hide className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="rounded-full bg-text-primary text-bg hover:opacity-90 px-5 py-2.5 text-xs font-medium inline-flex items-center gap-2 transition-all cursor-pointer"
                >
                  {pdfSaved ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>PDF Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Printer className="w-3.5 h-3.5" />
                      <span>Download PDF Resume</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="w-10 h-10 rounded-full border border-stroke bg-bg flex items-center justify-center text-muted hover:text-text-primary hover:border-[#89AACC] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Contact Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4 border-b border-stroke text-xs text-muted">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex items-center gap-1.5 hover:text-text-primary"
              >
                <Mail className="w-3.5 h-3.5 text-accent-ink" />
                <span>{PROFILE_DATA.email}</span>
              </a>
              <a
                href={`tel:${PROFILE_DATA.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-text-primary font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-accent-ink" />
                <span>{PROFILE_DATA.phone}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent-ink" />
                <span>{PROFILE_DATA.locationShort}</span>
              </span>
              <a
                href={PROFILE_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-text-primary"
              >
                <span>github.com/{PROFILE_DATA.handle}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={PROFILE_DATA.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-text-primary font-mono"
              >
                <span>{PROFILE_DATA.websiteDisplay}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Summary */}
            <div className="py-5 border-b border-stroke">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent-ink mb-2">
                Summary
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {PROFILE_DATA.resumeSummary}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="py-5 border-b border-stroke">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent-ink mb-3">
                Technical Skills
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-2xl border border-stroke bg-bg p-3.5"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent-ink block">
                      {group.category}
                    </span>
                    <p className="text-xs sm:text-sm text-text-primary mt-1">
                      {group.skills.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="py-5 border-b border-stroke">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent-ink mb-4">
                Projects
              </h3>
              <div className="space-y-4">
                {PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-2xl border border-stroke bg-bg p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h4 className="text-lg font-display italic text-text-primary">
                          {proj.name}
                        </h4>
                        <span className="font-mono text-[11px] text-muted">
                          · {proj.role}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-accent-ink">
                        {proj.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed mb-3">
                      {proj.description}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-text-primary/90">
                      {proj.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <span className="text-accent-ink">•</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Additional */}
            <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-accent-ink mb-2">
                  Education
                </h3>
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 text-accent-ink mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      FPT University{' '}
                      <span className="font-mono text-xs text-muted">
                        (2023 – 2026)
                      </span>
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      Major: Information Systems · GPA: {PROFILE_DATA.gpa}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-accent-ink mb-2">
                  Additional
                </h3>
                <div className="flex items-start gap-2.5">
                  <Languages className="w-4 h-4 text-accent-ink mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      IELTS: {PROFILE_DATA.ielts}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      English communication &amp; technical documentation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
