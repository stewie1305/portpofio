import React, { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  lenisScrollState,
  SmoothScrollContext,
} from './smoothScrollContext';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProviderProps {
  children: React.ReactNode;
  paused?: boolean;
}

const springOutEasing = (t: number): number => 1 - Math.pow(1 - t, 4);

export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({
  children,
  paused = false,
}) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.082,
      smoothWheel: true,
      wheelMultiplier: 1.02,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    const onLenisScroll = (e: Lenis) => {
      lenisScrollState.scroll = e.scroll;
      lenisScrollState.velocity = e.velocity;
      lenisScrollState.progress = e.progress;
      lenisScrollState.direction = e.direction;
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused]);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; duration?: number }
    ) => {
      const lenis = lenisRef.current;
      const resolvedTarget =
        typeof target === 'string' && !target.startsWith('#')
          ? `#${target}`
          : target;

      if (lenis) {
        lenis.start();
        lenis.scrollTo(resolvedTarget, {
          offset: options?.offset ?? 0,
          duration: options?.duration ?? 1.35,
          easing: springOutEasing,
        });
      } else if (typeof resolvedTarget === 'string') {
        const el = document.querySelector(resolvedTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};

export default SmoothScrollProvider;
