import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';

interface ScrollApi {
  scrollTo: (target: string | number, immediate?: boolean) => void;
  lock: (locked: boolean) => void;
}

const ScrollContext = createContext<ScrollApi>({ scrollTo: () => {}, lock: () => {} });
export const useScroll = () => useContext(ScrollContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.11 });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number, immediate = false) => {
    const el = typeof target === 'string' ? document.getElementById(target) : null;
    if (typeof target === 'string' && !el) return;
    const top = el ? el.getBoundingClientRect().top + window.scrollY : (target as number);
    const lenis = lenisRef.current;
    // Move keyboard focus with the view.
    el?.focus({ preventScroll: true });
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(top, { immediate, force: true, duration: 1.3 });
    } else {
      window.scrollTo({ top, behavior: immediate || prefersReducedMotion() ? 'instant' : 'smooth' });
    }
  }, []);

  const lock = useCallback((locked: boolean) => {
    if (locked) lenisRef.current?.stop();
    else lenisRef.current?.start();
    document.documentElement.style.overflow = locked ? 'hidden' : '';
  }, []);

  const api = useMemo(() => ({ scrollTo, lock }), [scrollTo, lock]);
  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
