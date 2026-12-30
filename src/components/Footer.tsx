import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Magnetic } from './Magnetic';
import { StaggerContainer, FadeInUpItem } from './StaggerFadeInUp';
import TearTicket from './TearTicket';
import { PROFILE_DATA } from '../data/portfolioData';

interface FooterProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenContact,
  onOpenResume,
}) => {
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const [ticketUsed, setTicketUsed] = useState(false);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        xPercent: -50,
        duration: 38,
        ease: 'none',
        repeat: -1,
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const marqueeText = Array.from({ length: 8 })
    .map(() => 'FULL-STACK CRAFT • REACT, TS & NODE.JS • ')
    .join('');

  return (
    <footer
      id="contact"
      tabIndex={-1}
      aria-label="Contact and Footer"
      className="relative bg-bg pt-16 md:pt-24 pb-10 md:pb-12 overflow-hidden focus:outline-none"
    >
      {/* Subtle Radial Atmospheric Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 100%, rgba(78, 133, 191, 0.14), rgba(137, 170, 204, 0.05) 45%, transparent 75%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent pointer-events-none z-[1]" />

      <div className="relative z-10">
        {/* GSAP Infinite Editorial Marquee */}
        <div className="w-full overflow-hidden py-6 mb-10 md:mb-14 select-none">
          <div
            ref={marqueeRef}
            className="flex whitespace-nowrap w-max text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic text-text-primary/90 tracking-tight leading-none"
          >
            <span className="pr-4">{marqueeText}</span>
            <span className="pr-4">{marqueeText}</span>
          </div>
        </div>

        {/* Center CTA + Interactive Perforated TearTicket */}
        <StaggerContainer
          staggerDelay={0.1}
          viewportMargin="-24px 0px -24px 0px"
          className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center flex flex-col items-center mb-16 md:mb-20"
        >
          <FadeInUpItem
            as="p"
            className="text-xs font-mono text-muted uppercase tracking-[0.3em] mb-4"
          >
            {PROFILE_DATA.availability}
          </FadeInUpItem>
          <FadeInUpItem
            as="h2"
            className="text-3xl sm:text-5xl md:text-6xl font-light text-text-primary tracking-tight max-w-2xl mb-8"
          >
            Let&apos;s build your next{' '}
            <span className="font-display italic">scalable web app</span> together.
          </FadeInUpItem>

          <FadeInUpItem className="w-full flex flex-col items-center mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-surface/80 border border-stroke px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-accent-ink">
              <span>Drag &amp; tear the stub to open direct message</span>
            </div>

            <div
              className={`w-full flex justify-center py-4 ${
                ticketUsed ? 'cursor-pointer' : ''
              }`}
              onClick={ticketUsed ? onOpenContact : undefined}
              title={ticketUsed ? 'Click to open message form' : undefined}
            >
              <TearTicket
                image="/images/ticket-artwork.jpg"
                imageAlt="Abstract brushed dark titanium icosahedron and smoked glass torus lit by ice-blue starlight"
                torn={ticketUsed}
                onTear={() => {
                  setTicketUsed(true);
                  onOpenContact();
                }}
                orientation="horizontal"
                scrim
                imageRadius={10}
                width={460}
                height={250}
                stubSize={154}
                radius={16}
                holes={12}
                holeSize={6}
                notch={3}
                roughness={0}
                tearAngle={30}
                stretch={30}
                resistance={0.45}
                rotate={4}
                tilt
                tiltMax={9}
                tiltReach={260}
                parallax={7}
                perspective={1000}
                background="#0f1218"
                stubBackground="#141821"
                color="#f5f5f5"
                accentColor="#89AACC"
                border
                borderColor="rgba(137, 170, 204, 0.28)"
                borderWidth={1}
                recenter
                ariaLabel="Tear off the direct pass stub to open the contact message form"
                stub={
                  <div className="h-full w-full p-4 pl-5 flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#89AACC]">
                          DIRECT PASS
                        </span>
                        <span className="font-mono text-[8px] px-1.5 py-0.5 rounded bg-[#61dca3]/15 text-[#61dca3] border border-[#61dca3]/30">
                          OPEN
                        </span>
                      </div>
                      <h3 className="font-display italic text-xl text-[#f5f5f5] leading-tight">
                        Admit One
                      </h3>
                      <p className="text-[11px] text-zinc-400 leading-snug mt-1">
                        Full-stack Dev · React, TS &amp; Node.js
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-2.5 flex flex-col gap-1.5">
                      <div
                        className="flex items-center gap-[2px] h-3.5 opacity-65"
                        aria-hidden="true"
                      >
                        {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 2].map(
                          (w, idx) => (
                            <span
                              key={idx}
                              style={{ width: `${w}px` }}
                              className="h-full bg-[#89AACC]/80 rounded-[0.5px]"
                            />
                          )
                        )}
                      </div>
                      <div className="flex items-center justify-between font-mono text-[9.5px]">
                        <span className="text-[#89AACC]">Tear Stub</span>
                        <span className="text-zinc-400 tracking-wider">
                          NH-2026
                        </span>
                      </div>
                    </div>
                  </div>
                }
              >
                <div className="h-full w-full p-4 flex flex-col justify-between text-left pointer-events-none">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#f5f5f5]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#61dca3]" />
                      <span>@{PROFILE_DATA.handle}</span>
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#89AACC]/90 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded border border-[#89AACC]/25">
                      FPTU · IS
                    </span>
                  </div>

                  <div className="pt-2">
                    <span className="block font-display italic text-2xl sm:text-[26px] text-[#f5f5f5] leading-none tracking-tight">
                      {PROFILE_DATA.fullName}
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#89AACC]">
                        Full-stack Engineering Pass
                      </span>
                      <span className="font-mono text-[9px] text-zinc-400">
                        HO CHI MINH CITY · VN
                      </span>
                    </div>
                  </div>
                </div>
              </TearTicket>
            </div>

            {ticketUsed && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="px-4 py-1.5 rounded-full bg-[#89AACC] text-[#0a0a0a] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Open Message Form ↗
                </button>
                <button
                  type="button"
                  onClick={() => setTicketUsed(false)}
                  className="px-4 py-1.5 rounded-full bg-surface border border-stroke hover:border-[#89AACC] text-muted hover:text-text-primary transition-colors cursor-pointer"
                >
                  Restore Ticket ↺
                </button>
              </div>
            )}
          </FadeInUpItem>

          <FadeInUpItem className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={0.4}>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="group relative inline-block rounded-full p-[2px] transition-transform duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-full accent-gradient" />
                <span className="relative inline-flex items-center gap-2.5 rounded-full bg-bg group-hover:bg-surface px-7 py-4 text-sm sm:text-base font-medium text-text-primary transition-colors">
                  <span>{PROFILE_DATA.email}</span>
                  <span className="text-accent-ink">↗</span>
                </span>
              </a>
            </Magnetic>

            <Magnetic strength={0.4}>
              <button
                type="button"
                onClick={onOpenContact}
                className="group relative rounded-full p-[2px] transition-transform duration-300 hover:scale-105 cursor-pointer"
              >
                <span className="absolute inset-0 rounded-full bg-stroke group-hover:opacity-0 transition-opacity" />
                <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative inline-flex items-center gap-2 rounded-full bg-surface px-7 py-4 text-sm sm:text-base font-medium text-text-primary">
                  <span>Send Direct Inquiry</span>
                  <span>→</span>
                </span>
              </button>
            </Magnetic>

            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full bg-surface/80 border border-stroke hover:border-[#89AACC] px-6 py-4 text-sm text-muted hover:text-text-primary transition-colors cursor-pointer"
              >
                <span>View Resume</span>
              </button>
            </Magnetic>
          </FadeInUpItem>
        </StaggerContainer>

        {/* Bottom Bar */}
        <StaggerContainer
          staggerDelay={0.1}
          viewportMargin="-30px"
          className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-8 border-t border-stroke flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted"
        >
          <FadeInUpItem
            subtle
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <Magnetic strength={0.3}>
              <a
                href={PROFILE_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors inline-block py-1"
              >
                GitHub (@{PROFILE_DATA.handle})
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a
                href={PROFILE_DATA.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors inline-block py-1 font-mono"
              >
                {PROFILE_DATA.websiteDisplay}
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a
                href={`tel:${PROFILE_DATA.phone}`}
                className="hover:text-text-primary transition-colors inline-block py-1 font-mono"
              >
                {PROFILE_DATA.phone}
              </a>
            </Magnetic>
            <span className="text-muted/80">{PROFILE_DATA.locationShort}</span>
          </FadeInUpItem>

          <FadeInUpItem
            subtle
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <span className="text-text-primary font-medium">
              Available for Full-stack Developer Roles
            </span>
            <span aria-hidden="true">·</span>
            <span>
              © {new Date().getFullYear()} {PROFILE_DATA.fullName}
            </span>
          </FadeInUpItem>
        </StaggerContainer>
      </div>
    </footer>
  );
};
