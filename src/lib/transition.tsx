import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';
import { useScroll } from './scroll';

const TransitionContext = createContext<(to: string) => void>(() => {});

export function PageTransition({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { scrollTo } = useScroll();
  const curtain = useRef<HTMLDivElement>(null);
  const covering = useRef(false);
  const previous = useRef<string | null>(null);

  const go = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    if (url.pathname === window.location.pathname) {
      window.history.replaceState(window.history.state, '', url.pathname + url.hash);
      scrollTo(url.hash.slice(1) || 0);
      return;
    }
    if (prefersReducedMotion()) {
      navigate(to);
      return;
    }
    if (covering.current) return;
    covering.current = true;
    gsap.fromTo(curtain.current, { yPercent: 100, visibility: 'visible' }, {
      yPercent: 0,
      duration: 0.55,
      ease: 'power4.inOut',
      onComplete: () => { navigate(to); },
    });
  }, [navigate, scrollTo]);

  // New page: place the scroll position before it is seen.
  useLayoutEffect(() => {
    const from = previous.current;
    const target = window.location.hash.slice(1);
    if (from === pathname) return;
    if (from === null && !target) {
      previous.current = pathname;
      return;
    }
    let cancelled = false;
    let timer = 0;
    // A short wait lets pinned sections measure themselves.
    // Only marked as handled once it has run, so a cancelled attempt is retried.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      timer = window.setTimeout(() => {
      previous.current = pathname;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      scrollTo(target || 0, true);
      if (!target) document.getElementById('main')?.focus({ preventScroll: true });
      if (covering.current) {
        gsap.to(curtain.current, {
          yPercent: -100,
          duration: 0.7,
          delay: 0.1,
          ease: 'power4.inOut',
          onComplete: () => {
            covering.current = false;
            gsap.set(curtain.current, { visibility: 'hidden' });
          },
        });
      }
    }, 80);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname, scrollTo]);

  useEffect(() => {
    document.fonts.ready.then(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
  }, [pathname]);

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <div ref={curtain} aria-hidden="true" className="invisible fixed inset-0 z-[90] grid place-items-center bg-lime text-ink">
        <span className="display text-[14vw]">×</span>
      </div>
    </TransitionContext.Provider>
  );
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** An ordinary link (new tab and copy address still work) that plays the page transition on click. */
export function TLink({ to, onClick, ...rest }: Props) {
  const go = useContext(TransitionContext);
  return (
    <a
      {...rest}
      href={to}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(to);
      }}
    />
  );
}
