import { createContext, useContext } from 'react';

export const lenisScrollState = {
  scroll: 0,
  velocity: 0,
  progress: 0,
  direction: 1,
};

export interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number }
  ) => void;
}

export const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: (target) => {
    if (typeof target === 'string') {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  },
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);
