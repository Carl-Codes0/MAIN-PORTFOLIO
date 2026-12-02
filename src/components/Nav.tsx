import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { navItems, profile } from '../data/profile';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useScroll } from '../lib/scroll';
import { TLink } from '../lib/transition';

export function Nav() {
  const { pathname } = useLocation();
  const { lock } = useScroll();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current!.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      header.current!.dataset.solid = String(y > 40);
      if (Math.abs(y - last) > 6) {
        header.current!.dataset.hidden = String(y > last && y > 400);
        last = y;
      }
      if (pathname === '/') {
        let current = 'home';
        for (const { id } of navItems) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) current = id;
        }
        setActive(current);
      } else {
        setActive(pathname.startsWith('/work') ? 'work' : '');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    ScrollTrigger.addEventListener('refresh', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      ScrollTrigger.removeEventListener('refresh', onScroll);
    };
  }, [pathname]);

  useGSAP(() => {
    menuTl.current = gsap
      .timeline({ paused: true, onReverseComplete: () => { gsap.set(menu.current, { visibility: 'hidden' }); } })
      .fromTo(menu.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power4.inOut' })
      .from('[data-menu-item]', { yPercent: 105, stagger: 0.055, duration: 0.6 }, '-=0.2')
      .from('[data-menu-foot]', { opacity: 0, y: 16 }, '-=0.45');
  }, { scope: menu });

  useEffect(() => {
    const tl = menuTl.current!;
    if (open) gsap.set(menu.current, { visibility: 'visible' });
    if (prefersReducedMotion()) {
      tl.progress(open ? 1 : 0).pause();
      if (!open) gsap.set(menu.current, { visibility: 'hidden' });
    }
    else if (open) tl.timeScale(1).play();
    else tl.timeScale(2.4).reverse();
    if (!open) return;
    lock(true);
    const page = document.getElementById('page');
    page?.setAttribute('inert', '');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const wide = window.matchMedia('(min-width: 768px)');
    const onWide = () => { if (wide.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      lock(false);
      page?.removeAttribute('inert');
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open, lock]);

  // Release the page before the link scrolls or moves focus.
  const close = () => {
    setOpen(false);
    if (open) {
      lock(false);
      document.getElementById('page')?.removeAttribute('inert');
    }
  };

  return (
    <>
      <div ref={progress} aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-lime" style={{ transform: 'scaleX(0)' }} />
      <header ref={header} className={`shell fixed inset-x-0 top-0 z-50 border-b border-transparent text-bone transition-[translate,background-color,border-color] duration-500 data-[solid=true]:border-white/10 data-[solid=true]:bg-ink/90 data-[solid=true]:backdrop-blur-sm focus-within:!translate-y-0 ${open ? '!border-transparent !bg-transparent' : 'data-[hidden=true]:-translate-y-full'}`}>
        <div data-nav className="flex h-[4.5rem] items-center justify-between gap-6">
          <TLink to="/#home" onClick={close} className="display flex min-h-11 items-center gap-1.5 text-xl">
            CJA<span aria-hidden="true" className="text-lime">×</span>
            <span className="sr-only">{profile.name}, home</span>
          </TLink>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex gap-1 lg:gap-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <TLink to={`/#${item.id}`} aria-current={active === item.id ? 'location' : undefined} className="label group relative block px-2 py-3 text-bone/70 transition-colors hover:text-bone aria-[current]:text-bone">
                    {item.label}
                    <span aria-hidden="true" className="absolute inset-x-2 bottom-1 h-px origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <TLink to="/#contact" className="label hidden min-h-11 items-center gap-3 md:flex">
            <span aria-hidden="true" className="pulse size-2 rounded-full bg-lime" />
            <span className="u-link">Available<span className="hidden lg:inline"> for work</span></span>
          </TLink>
          <button ref={toggle} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" className="label -mr-2 min-h-11 px-2 md:hidden">
            {open ? 'Close ×' : 'Menu ＝'}
          </button>
        </div>
      </header>
      <div ref={menu} id="mobile-menu" inert={!open} data-lenis-prevent className="shell invisible fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-coal pb-8 pt-24 md:hidden">
        <nav aria-label="Mobile">
          <ul>
            {navItems.map((item) => (
              <li key={item.id} className="overflow-hidden border-b border-white/10">
                <TLink data-menu-item="" to={`/#${item.id}`} onClick={close} aria-current={active === item.id ? 'location' : undefined} className="display block py-3.5 text-[clamp(1.75rem,8vw,2.75rem)] aria-[current]:text-lime">
                  {item.label}
                </TLink>
              </li>
            ))}
          </ul>
        </nav>
        <div data-menu-foot className="mt-8 space-y-3 text-sm text-fog">
          <p className="flex items-center gap-3 text-bone"><span aria-hidden="true" className="pulse size-2 rounded-full bg-lime" />{profile.availability}</p>
          <a href={`mailto:${profile.email}`} className="block break-all py-1">{profile.email}</a>
          <p className="flex gap-6">
            {profile.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="label py-2 text-bone">{s.label} ↗</a>)}
          </p>
        </div>
      </div>
    </>
  );
}
