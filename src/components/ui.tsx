import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import type { Shot } from '../data/projects';

const FINE_POINTER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(FINE_POINTER, () => {
      const el = ref.current!;
      const inner = el.firstElementChild as HTMLElement;
      const x = gsap.quickTo(inner, 'x', { duration: 0.5, ease: 'power3' });
      const y = gsap.quickTo(inner, 'y', { duration: 0.5, ease: 'power3' });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * strength);
        y((e.clientY - r.top - r.height / 2) * strength);
      };
      const leave = () => { x(0); y(0); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
  }, { scope: ref });
  return <span ref={ref} className="inline-flex">{children}</span>;
}

/** A soft follower ring. The native cursor stays, so precision is never lost. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(FINE_POINTER, () => {
      const el = ring.current!;
      gsap.set(el, { xPercent: -50, yPercent: -50 });
      const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
      const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
      let last: [number, number] | null = null;
      const describe = (target: Element) => {
        const label = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
        el.dataset.state = label ? 'label' : target.closest('a, button') ? 'hover' : 'idle';
        text.current!.textContent = label;
      };
      const move = (e: PointerEvent) => {
        last = [e.clientX, e.clientY];
        x(e.clientX);
        y(e.clientY);
        describe(e.target as Element);
        el.style.visibility = 'visible';
      };
      const scrolled = () => {
        const under = last && document.elementFromPoint(...last);
        if (under) describe(under);
      };
      const out = () => { el.style.visibility = 'hidden'; };
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('scroll', scrolled, { passive: true });
      document.documentElement.addEventListener('pointerleave', out);
      return () => {
        window.removeEventListener('scroll', scrolled);
        window.removeEventListener('pointermove', move);
        document.documentElement.removeEventListener('pointerleave', out);
        out();
      };
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={ring} aria-hidden="true" data-state="idle" className="pointer-events-none invisible fixed left-0 top-0 z-[80] grid size-8 place-items-center rounded-full border border-white/70 mix-blend-difference transition-[width,height,background-color] duration-300 data-[state=hover]:size-14 data-[state=label]:size-24 data-[state=label]:border-lime data-[state=label]:bg-lime data-[state=label]:mix-blend-normal">
      <span ref={text} className="label text-ink" />
    </div>
  );
}

export function Picture({ shot, sizes, eager = false, className = '' }: { shot: Shot; sizes: string; eager?: boolean; className?: string }) {
  return (
    <img
      src={`/images/${shot.name}-${shot.widths[shot.widths.length - 1]}.webp`}
      srcSet={shot.widths.map((w) => `/images/${shot.name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  );
}

/** Compact section heading: small eyebrow, title with a muted or accent second half, optional note. */
export function SectionHead({ eyebrow, title, accent, note, id, light = false }: { eyebrow: string; title: string; accent?: string; note?: string; id?: string; light?: boolean }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div>
        <p data-reveal className="label flex items-center gap-3">
          <span aria-hidden="true" className={`h-px w-8 ${light ? 'bg-ink' : 'bg-lime'}`} />
          {eyebrow}
        </p>
        <h2 id={id} className="display h-title mt-4">
          <span data-split className="block">
            {title}{accent && <> <span className={light ? 'text-ink/40' : 'text-lime'}>{accent}</span></>}
          </span>
        </h2>
      </div>
      {note && <p data-reveal className={`max-w-sm text-sm leading-relaxed ${light ? 'text-smoke' : 'text-fog'}`}>{note}</p>}
    </header>
  );
}

export function ExtLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 ${className}`}>
      <span className="u-link">{children}</span>
      <ArrowUpRight aria-hidden="true" className="size-[1em]" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Registration crosses, the recurring mark of the layout grid. */
export function Crosses({ points, className = '' }: { points: [number, number][]; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {points.map(([x, y]) => (
        <span key={`${x}-${y}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
          <span data-cross className="block text-base font-light text-bone/60">×</span>
        </span>
      ))}
    </div>
  );
}
