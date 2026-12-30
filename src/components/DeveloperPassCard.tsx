import React, { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GraduationCap, Languages, MapPin, RotateCw } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

const SPRING_CFG = { stiffness: 220, damping: 24, mass: 0.7 };

export const DeveloperPassCard: React.FC = () => {
  const [flipped, setFlipped] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const tiltX = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), SPRING_CFG);
  const tiltY = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), SPRING_CFG);
  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${sheenX}% ${sheenY}%, rgba(220, 235, 255, 0.22), transparent 65%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    rawX.set(x - 0.5);
    rawY.set(y - 0.5);
    sheenX.set(x * 100);
    sheenY.set(y * 100);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  return (
    <div className="relative w-full h-[460px] sm:h-[520px] flex flex-col items-center justify-center select-none">
      {/* Lanyard Strap Visual */}
      <div
        aria-hidden="true"
        className="w-8 h-16 -mb-3 rounded-t-sm bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-700 border-x border-white/10 shadow-lg flex flex-col items-center justify-end pb-1.5 z-10"
      >
        <div className="w-4 h-2.5 rounded-full border border-[#89AACC]/60 bg-[#0d1016]" />
      </div>

      {/* 3D Interactive Pass Stage */}
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label="Interactive developer pass for Nguyen Minh Hoang. Click or press Enter to flip between profile front and credentials back."
        onClick={() => setFlipped((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          perspective: 1200,
          rotateX: tiltX,
          rotateY: tiltY,
        }}
        className="relative w-[300px] sm:w-[330px] h-[410px] sm:h-[430px] cursor-pointer focus:outline-none"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 180, damping: 22, mass: 0.85 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full"
        >
          {/* FRONT FACE */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-[28px] border border-[#89AACC]/35 bg-[#0d1016] text-[#f5f5f5] p-6 flex flex-col justify-between overflow-hidden shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
          >
            <motion.div
              aria-hidden="true"
              style={{ background: sheenBg }}
              className="pointer-events-none absolute inset-0 z-10"
            />

            {/* Subtle blueprint grid texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #89AACC 1px, transparent 1px), linear-gradient(to bottom, #89AACC 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />

            {/* Slot punch + Top Metadata */}
            <div className="relative z-20 flex flex-col items-center">
              <div className="w-12 h-2 rounded-full bg-black/80 border border-white/15 mb-5" />
              <div className="w-full flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#89AACC]">
                <span>DEV PASS · 2026</span>
                <span className="inline-flex items-center gap-1 text-[#61dca3]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#61dca3]" />
                  OPEN TO WORK
                </span>
              </div>
            </div>

            {/* Center Portrait & Identity */}
            <div className="relative z-20 flex flex-col items-center text-center my-auto">
              <div className="w-28 h-28 rounded-full p-[2px] accent-gradient mb-5 shadow-[0_0_32px_rgba(137,170,204,0.28)]">
                <div className="w-full h-full rounded-full bg-[#090b10] overflow-hidden">
                  <img
                    src="/images/portrait-studio.jpg"
                    alt={PROFILE_DATA.fullName}
                    draggable={false}
                    className="w-full h-full object-cover object-[47%_38%] scale-[1.5] origin-[47%_38%]"
                  />
                </div>
              </div>
              <h3 className="font-display italic text-3xl text-white leading-none">
                {PROFILE_DATA.fullName}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#89AACC] mt-2">
                Full-stack Developer
              </p>
              <p className="text-xs text-zinc-400 mt-1.5">
                React · TypeScript · Node.js · Express
              </p>
            </div>

            {/* Bottom Strip */}
            <div className="relative z-20 border-t border-white/10 pt-3.5 flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#89AACC]" />
                HO CHI MINH CITY
              </span>
              <span className="inline-flex items-center gap-1 text-[#89AACC]">
                <RotateCw className="w-3 h-3" />
                FLIP
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="absolute inset-0 rounded-[28px] border border-[#89AACC]/40 bg-[#10141d] text-[#f5f5f5] p-6 flex flex-col justify-between overflow-hidden shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
          >
            <div className="flex flex-col items-center">
              <div className="w-12 h-2 rounded-full bg-black/80 border border-white/15 mb-5" />
              <div className="w-full flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#89AACC]">
                <span>CREDENTIALS</span>
                <span>@{PROFILE_DATA.handle}</span>
              </div>
            </div>

            <div className="space-y-4 my-auto text-left">
              <div className="rounded-2xl border border-white/10 bg-black/35 p-3.5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#89AACC] mb-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Education</span>
                </div>
                <p className="text-sm font-medium text-white">
                  FPT University (2023–2026) · GPA {PROFILE_DATA.gpa}
                </p>
                <p className="text-xs text-zinc-400">Major: Information Systems</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/35 p-3.5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#89AACC] mb-1">
                  <Languages className="w-3.5 h-3.5" />
                  <span>English &amp; Core Stack</span>
                </div>
                <p className="text-sm font-medium text-white">
                  IELTS Band {PROFILE_DATA.ielts} · Top 100 MoMo Tech &apos;26
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  React · TypeScript · Node.js · Express.js · SQL Server · MySQL · MongoDB
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/35 p-3.5 font-mono text-[11px] text-zinc-300 space-y-1">
                <div className="truncate">{PROFILE_DATA.email}</div>
                <div className="text-zinc-400">
                  {PROFILE_DATA.phone} · {PROFILE_DATA.websiteDisplay}
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span>NH-2026-FS</span>
              <span className="inline-flex items-center gap-1 text-[#89AACC]">
                <RotateCw className="w-3 h-3" />
                FRONT
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <span className="mt-4 text-[11px] font-mono text-muted">
        Hover to tilt · Click pass to flip · @{PROFILE_DATA.handle}
      </span>
    </div>
  );
};

export default DeveloperPassCard;
