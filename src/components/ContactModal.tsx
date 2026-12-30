import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Check,
  CheckCircle2,
  Copy,
  Send,
  AlertCircle,
  Mail,
  MapPin,
  Clock,
  Phone,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FieldName = 'name' | 'email' | 'organization' | 'message';

interface SubmittedInquiry {
  refId: string;
  name: string;
  email: string;
  organization: string;
  scope: string;
  timeline: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const PROJECT_SCOPES = [
  'Full-stack Developer Role',
  'Frontend (React / TypeScript)',
  'Backend (Node.js / Express)',
  'Internship / Collaboration',
] as const;

const TIMELINE_OPTIONS = [
  'Immediate',
  'Within 2–4 Weeks',
  'Next Quarter',
  'Flexible / Exploratory',
] as const;

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
}) => {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [scope, setScope] = useState<string>(PROJECT_SCOPES[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[0]);
  const [message, setMessage] = useState('');

  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    organization: false,
    message: false,
  });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const validateField = (field: FieldName, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Please enter your name.';
      return undefined;
    }
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address.';
      return undefined;
    }
    if (field === 'message') {
      if (!trimmed) return 'Please share a brief message.';
      if (trimmed.length < 4) return 'Please enter at least 4 characters.';
      return undefined;
    }
    return undefined;
  };

  const errors = {
    name: validateField('name', name),
    email: validateField('email', email),
    organization: undefined,
    message: validateField('message', message),
  };

  const isFormValid = !errors.name && !errors.email && !errors.message;
  const readinessCompleted =
    Number(!errors.name) + Number(!errors.email) + 1 + Number(!errors.message);

  const handleCopy = (field: 'email' | 'phone', value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const buildMailtoHref = (data: SubmittedInquiry) => {
    const subject = encodeURIComponent(
      `[${data.scope}] Inquiry from ${data.name}${data.organization ? ` (${data.organization})` : ''}`
    );
    const body = encodeURIComponent(
      `Hi Nguyen Minh Hoang,\n\n${data.message}\n\n---\nFrom: ${data.name}\nEmail: ${data.email}\nTeam/Company: ${data.organization || 'N/A'}\nScope: ${data.scope}\nTimeline: ${data.timeline}\nRef: ${data.refId}`
    );
    return `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ name: true, email: true, organization: true, message: true });

    if (!isFormValid) {
      if (errors.name) nameInputRef.current?.focus();
      else if (errors.email) emailInputRef.current?.focus();
      else if (errors.message) messageInputRef.current?.focus();
      return;
    }

    const refId = `NH-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const payload: SubmittedInquiry = {
      refId,
      name: name.trim(),
      email: email.trim(),
      organization: organization.trim(),
      scope,
      timeline,
      message: message.trim(),
    };

    setSubmitted(payload);
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setTouched({ name: false, email: false, organization: false, message: false });
    setSubmitAttempted(false);
  };

  const getFieldClass = (field: FieldName, error?: string) => {
    const isDirty = touched[field] || submitAttempted;
    if (!isDirty) return 'border-stroke focus:border-[#89AACC]';
    if (error) return 'border-rose-500/80 focus:border-rose-400';
    return 'border-[#89AACC]/70 focus:border-[#89AACC]';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-stroke bg-surface text-text-primary shadow-2xl grid grid-cols-1 lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-40 w-9 h-9 rounded-full border border-stroke bg-bg/90 flex items-center justify-center text-muted hover:text-text-primary hover:border-[#89AACC] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Column */}
            <aside className="lg:col-span-5 bg-bg/55 border-b lg:border-b-0 lg:border-r border-stroke p-6 sm:p-8 flex flex-col justify-between gap-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-ink block mb-2">
                  Direct Contact
                </span>
                <h3
                  id="contact-modal-title"
                  className="text-3xl sm:text-4xl font-light tracking-tight leading-[1.05]"
                >
                  Start a{' '}
                  <span className="font-display italic">conversation</span>.
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed mt-3">
                  Looking for a Full-stack Developer skilled in React, TypeScript,
                  Node.js, Express.js, and modern databases? Reach out directly
                  via email, phone, or the brief builder here.
                </p>
              </div>

              <div className="divide-y divide-stroke/70 border-y border-stroke/70 text-xs">
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-3.5 h-3.5 text-accent-ink shrink-0" />
                    <span className="font-mono text-text-primary truncate">
                      {PROFILE_DATA.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE_DATA.email)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-ink hover:underline shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Phone className="w-3.5 h-3.5 text-accent-ink shrink-0" />
                    <span className="font-mono text-text-primary">
                      {PROFILE_DATA.phone}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE_DATA.phone)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-ink hover:underline shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="py-3.5 flex items-center gap-2.5 text-muted">
                  <MapPin className="w-3.5 h-3.5 text-accent-ink shrink-0" />
                  <span>{PROFILE_DATA.location}</span>
                </div>

                <div className="py-3.5 flex items-center gap-2.5 text-muted">
                  <Clock className="w-3.5 h-3.5 text-accent-ink shrink-0" />
                  <span>Ho Chi Minh City · UTC+7</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                    <span className="text-muted uppercase tracking-[0.16em]">
                      Brief Readiness
                    </span>
                    <span className="text-accent-ink tabular-nums">
                      0{readinessCompleted} / 04
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-stroke/60 overflow-hidden">
                    <motion.div
                      animate={{ width: `${(readinessCompleted / 4) * 100}%` }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-[#89AACC]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-muted">
                  <a
                    href={PROFILE_DATA.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-text-primary transition-colors"
                  >
                    <span>GitHub (@{PROFILE_DATA.handle})</span>
                    <ArrowUpRight className="w-3 h-3 text-accent-ink" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key={submitted.refId}
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="py-4 flex flex-col items-center text-center space-y-5"
                  >
                    <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 sm:p-8 w-full flex flex-col items-center space-y-3">
                      <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Brief Prepared · {submitted.refId}
                      </span>
                      <h4 className="text-2xl sm:text-3xl font-display italic text-text-primary">
                        Message Ready to Send
                      </h4>
                      <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed">
                        Thanks,{' '}
                        <span className="text-text-primary font-medium">
                          {submitted.name}
                        </span>
                        . Launch your email client below to deliver this message
                        directly to{' '}
                        <span className="font-mono text-text-primary">
                          {PROFILE_DATA.email}
                        </span>
                        .
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                      <button
                        type="button"
                        onClick={() => setSubmitted(null)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-stroke hover:border-[#89AACC] bg-bg px-4 py-2.5 text-xs font-medium text-text-primary cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-accent-ink" />
                        <span>Write Another</span>
                      </button>

                      <a
                        href={buildMailtoHref(submitted)}
                        className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:opacity-90 px-6 py-2.5 text-xs sm:text-sm font-semibold transition-opacity"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Email Client ↗</span>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-name"
                          className="font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Your Name <span className="text-accent-ink">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                          placeholder="Minh Tran"
                          className={`w-full rounded-xl border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted/55 focus:outline-none transition-colors ${getFieldClass(
                            'name',
                            errors.name
                          )}`}
                        />
                        {(touched.name || submitAttempted) && errors.name && (
                          <p className="inline-flex items-center gap-1 text-[11px] text-rose-400">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-email"
                          className="font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Email Address <span className="text-accent-ink">*</span>
                        </label>
                        <input
                          ref={emailInputRef}
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                          placeholder="recruiter@company.com"
                          className={`w-full rounded-xl border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted/55 focus:outline-none transition-colors ${getFieldClass(
                            'email',
                            errors.email
                          )}`}
                        />
                        {(touched.email || submitAttempted) && errors.email && (
                          <p className="inline-flex items-center gap-1 text-[11px] text-rose-400">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-org"
                          className="font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Company / Team (Optional)
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Engineering Team / Company"
                          className="w-full rounded-xl border border-stroke focus:border-[#89AACC] bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted/55 focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-timeline"
                          className="font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Target Timeline
                        </label>
                        <select
                          id="contact-timeline"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="w-full rounded-xl border border-stroke bg-bg px-3.5 py-2.5 text-sm text-text-primary focus:border-[#89AACC] focus:outline-none transition-colors cursor-pointer"
                        >
                          {TIMELINE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Inquiry Topic
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {PROJECT_SCOPES.map((item) => {
                          const isSelected = scope === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setScope(item)}
                              className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-text-primary text-bg border-text-primary font-medium'
                                  : 'bg-bg text-muted border-stroke hover:text-text-primary hover:border-[#89AACC]/60'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-[11px] uppercase tracking-wider text-muted"
                      >
                        Message <span className="text-accent-ink">*</span>
                      </label>
                      <textarea
                        ref={messageInputRef}
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onBlur={() => setTouched((p) => ({ ...p, message: true }))}
                        placeholder="Share role details, team tech stack, or interview availability..."
                        className={`w-full rounded-xl border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted/55 focus:outline-none transition-colors resize-none ${getFieldClass(
                          'message',
                          errors.message
                        )}`}
                      />
                      {(touched.message || submitAttempted) && errors.message && (
                        <p className="inline-flex items-center gap-1 text-[11px] text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:opacity-90 px-6 py-3 text-xs sm:text-sm font-medium transition-opacity cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Prepare Inquiry</span>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
