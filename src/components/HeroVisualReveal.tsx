import React, { useEffect, useRef, useState } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';

interface HeroVisualRevealProps {
  isDark: boolean;
  compact?: boolean;
}

export const HeroVisualReveal: React.FC<HeroVisualRevealProps> = ({
  isDark,
  compact = false,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const blueprintLayerRef = useRef<HTMLDivElement | null>(null);
  const lensRingRef = useRef<HTMLDivElement | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isLockedBlueprint, setIsLockedBlueprint] = useState(false);

  const targetRef = useRef({ x: 200, y: 240, r: 0, tiltX: 0, tiltY: 0 });
  const currentRef = useRef({ x: 200, y: 240, r: 0, tiltX: 0, tiltY: 0 });
  const hoveringRef = useRef(false);
  const lockedRef = useRef(false);

  useEffect(() => {
    hoveringRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    lockedRef.current = isLockedBlueprint;
  }, [isLockedBlueprint]);

  useEffect(() => {
    const stage = stageRef.current;
    const blueprintLayer = blueprintLayerRef.current;
    const lensRing = lensRingRef.current;
    if (!stage || !blueprintLayer) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const rectInit = stage.getBoundingClientRect();
    const initX = rectInit.width * 0.5 || 200;
    const initY = rectInit.height * 0.44 || 240;
    targetRef.current.x = initX;
    targetRef.current.y = initY;
    currentRef.current.x = initX;
    currentRef.current.y = initY;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const rect = stage.getBoundingClientRect();
      const maxDim = Math.max(rect.width || 420, rect.height || 560) * 1.35;

      if (lockedRef.current) {
        targetRef.current.r = maxDim;
      } else if (hoveringRef.current) {
        targetRef.current.r = Math.min(rect.width || 400, 380) * 0.44;
      } else {
        targetRef.current.r = 0;
        targetRef.current.tiltX = 0;
        targetRef.current.tiltY = 0;
      }

      const posEase = reducedMotion ? 1 : Math.min(1, dt * 16);
      const radEase = reducedMotion ? 1 : Math.min(1, dt * 11);

      currentRef.current.x +=
        (targetRef.current.x - currentRef.current.x) * posEase;
      currentRef.current.y +=
        (targetRef.current.y - currentRef.current.y) * posEase;
      currentRef.current.r +=
        (targetRef.current.r - currentRef.current.r) * radEase;
      currentRef.current.tiltX +=
        (targetRef.current.tiltX - currentRef.current.tiltX) * posEase;
      currentRef.current.tiltY +=
        (targetRef.current.tiltY - currentRef.current.tiltY) * posEase;

      const { x, y, r, tiltX, tiltY } = currentRef.current;

      if (r < 0.8) {
        blueprintLayer.style.opacity = '0';
        blueprintLayer.style.maskImage = 'none';
        blueprintLayer.style.webkitMaskImage = 'none';
      } else {
        blueprintLayer.style.opacity = '1';
        const innerStop = Math.max(0, r * 0.56);
        const midStop = Math.max(0, r * 0.82);
        const gradientMask = `radial-gradient(circle ${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, rgba(0,0,0,1) 0px, rgba(0,0,0,0.96) ${innerStop.toFixed(1)}px, rgba(0,0,0,0.45) ${midStop.toFixed(1)}px, rgba(0,0,0,0) ${r.toFixed(1)}px)`;
        blueprintLayer.style.maskImage = gradientMask;
        blueprintLayer.style.webkitMaskImage = gradientMask;
      }

      if (lensRing) {
        const showRing = hoveringRef.current && !lockedRef.current && r > 8;
        lensRing.style.opacity = showRing ? '1' : '0';
        lensRing.style.width = `${(r * 1.85).toFixed(1)}px`;
        lensRing.style.height = `${(r * 1.85).toFixed(1)}px`;
        lensRing.style.transform = `translate3d(${(x - r * 0.925).toFixed(1)}px, ${(y - r * 0.925).toFixed(1)}px, 0)`;
      }

      if (!reducedMotion) {
        stage.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    targetRef.current.x = px;
    targetRef.current.y = py;

    const normX = (px / Math.max(1, rect.width) - 0.5) * 2;
    const normY = (py / Math.max(1, rect.height) - 0.5) * 2;
    targetRef.current.tiltX = -normY * 4;
    targetRef.current.tiltY = normX * 4;
  };

  return (
    <div
      className={`relative select-none ${
        compact
          ? 'w-[138px] sm:w-[156px] shrink-0'
          : 'w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px] mx-auto'
      }`}
    >
      {/* Ambient studio halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-[2.5rem] blur-3xl opacity-50 transition-opacity duration-500 ${
          compact ? '-inset-3' : '-inset-6'
        }`}
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 40%, rgba(137, 170, 204, 0.24), rgba(249, 115, 22, 0.1) 45%, transparent 75%)'
            : 'radial-gradient(circle at 50% 40%, rgba(53, 114, 176, 0.18), rgba(234, 88, 12, 0.08) 45%, transparent 75%)',
        }}
      />

      {/* Interactive Frame */}
      <div
        ref={stageRef}
        role="button"
        tabIndex={0}
        aria-pressed={isLockedBlueprint}
        aria-label="Nguyen Minh Hoang portrait. Move cursor over the photo to reveal the graphite sketch, or click/press Enter to toggle full graphite view."
        onPointerEnter={(e) => {
          setIsHovered(true);
          updatePointer(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!isHovered) setIsHovered(true);
          updatePointer(e.clientX, e.clientY);
        }}
        onPointerLeave={() => {
          setIsHovered(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          updatePointer(e.clientX, e.clientY);
          setIsLockedBlueprint((prev) => !prev);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsLockedBlueprint((prev) => !prev);
          }
        }}
        className={`group relative aspect-[3/4] w-full border border-stroke/90 hover:border-[#89AACC]/60 focus-visible:border-[#89AACC] bg-surface/85 backdrop-blur-md overflow-hidden shadow-2xl cursor-crosshair transition-colors duration-300 will-change-transform focus:outline-none ${
          compact ? 'rounded-2xl' : 'rounded-[2rem]'
        }`}
      >
        {/* Base Layer: Portrait */}
        <img
          src="/images/portrait-studio.jpg"
          alt="Nguyen Minh Hoang portrait"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover object-[47%_42%] scale-[1.12] origin-[47%_42%] pointer-events-none"
        />

        {/* Graphite Sketch Reveal Layer */}
        <div
          ref={blueprintLayerRef}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-0"
        >
          <img
            src="/images/portrait-graphite.jpg"
            alt=""
            draggable={false}
            className="w-full h-full object-cover object-[47%_42%] scale-[1.12] origin-[47%_42%] contrast-125"
          />
        </div>

        {/* Cursor Lens Ring */}
        <div
          ref={lensRingRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 rounded-full border border-[#89AACC]/55 opacity-0 transition-opacity duration-200"
          style={{
            boxShadow:
              '0 0 24px rgba(137, 170, 204, 0.22), inset 0 0 18px rgba(255, 255, 255, 0.08)',
          }}
        />

        {/* Top Scrim & Index */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/65 to-transparent ${
            compact ? 'h-12' : 'h-20'
          }`}
        />
        <div
          className={`pointer-events-none absolute flex items-center justify-between font-mono uppercase text-white/85 ${
            compact
              ? 'top-2.5 left-3 right-3 text-[8px] tracking-[0.14em]'
              : 'top-4 left-5 right-5 text-[10px] tracking-[0.2em]'
          }`}
        >
          <span>@{PROFILE_DATA.handle}</span>
          <span className="text-[#89AACC]">{compact ? '#13' : '00 · PORTRAIT'}</span>
        </div>

        {/* Bottom Scrim & Interactive Status */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent ${
            compact ? 'h-16' : 'h-32'
          }`}
        />
        {compact ? (
          <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[9px] font-mono text-white/90">
            <span className="inline-flex items-center gap-1 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#61dca3]" />
              {isLockedBlueprint ? 'Graphite' : 'Portrait'}
            </span>
            <span className="text-[#89AACC]">FPTU</span>
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-x-5 bottom-4 space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#F5F5F5]/95 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#61dca3]" />
                {isLockedBlueprint
                  ? 'Graphite Mode · Locked'
                  : isHovered
                    ? 'Sketch Reveal Active'
                    : 'Hover for Graphite'}
              </span>
              <span className="text-[#89AACC] tracking-wider">
                {isLockedBlueprint ? 'Click to reset' : 'Click to lock'}
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-white/60 border-t border-white/10 pt-2">
              <span>REACT · TS · NODE · EXPRESS</span>
              <span>FPTU · HCMC</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroVisualReveal;
