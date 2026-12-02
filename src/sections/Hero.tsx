import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { gsap, SplitText, useGSAP, MOTION_OK, DESKTOP_MOTION } from '../lib/gsap';
import { TLink } from '../lib/transition';
import { Crosses, Magnetic } from '../components/ui';

let introPlayed = false;

const arcs = [
  { r: 250, top: 105, opacity: 0.28 },
  { r: 330, top: 55, opacity: 0.16 },
  { r: 420, top: 5, opacity: 0.09 },
];

/** Sizes a single line of type so it spans its container exactly. */
function useFitText() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const box = el.parentElement!;
    const fit = () => {
      el.style.fontSize = '100px';
      el.style.fontSize = `${(box.clientWidth / el.offsetWidth) * 99.6}px`;
    };
    fit();
    document.fonts.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);
  return ref;
}

function LocalTime() {
  const format = () => new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', timeZone: profile.timeZone }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 20000);
    return () => clearInterval(id);
  }, []);
  return <>Cebu — {time}</>;
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const loader = useRef<HTMLDivElement>(null);
  const nameRef = useFitText();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      if (!introPlayed && window.scrollY < 10 && !window.location.hash.slice(1).replace('home', '')) {
        const count = { v: 0 };
        const num = loader.current!.querySelector('b')!;
        tl.set(loader.current, { display: 'flex' })
          .to(count, { v: 100, duration: 0.85, ease: 'power2.inOut', onUpdate: () => { num.textContent = String(Math.round(count.v)).padStart(3, '0'); } })
          .fromTo(loader.current!.querySelector('i'), { scaleX: 0 }, { scaleX: 1, duration: 0.85, ease: 'power2.inOut' }, 0)
          .to(loader.current, { yPercent: -100, duration: 0.7, ease: 'power4.inOut' })
          .set(loader.current, { display: 'none' });
      }
      const headline = SplitText.create(q('[data-headline]'), { type: 'words', mask: 'words' });
      tl.addLabel('in', tl.duration() ? '-=0.45' : 0)
        .from(q('[data-portrait]'), { scale: 1.18, opacity: 0, duration: 1.8 }, 'in')
        .from(q('[data-arc]'), { strokeDashoffset: 1, duration: 1.8, stagger: 0.12, ease: 'power2.inOut' }, 'in')
        .from(q('[data-char]'), { yPercent: 108, duration: 1.1, stagger: 0.05 }, 'in+=0.15')
        .from(q('[data-script]'), { opacity: 0, x: -30 }, 'in+=0.5')
        .from(headline.words, { yPercent: 115, duration: 0.9, stagger: 0.07 }, 'in+=0.35')
        .from(q('[data-fade]'), { opacity: 0, y: 20, stagger: 0.07 }, 'in+=0.55')
        .from(q('[data-cross]'), { opacity: 0, scale: 0, rotate: -90, stagger: { each: 0.03, from: 'random' }, duration: 0.5 }, 'in+=0.6')
        .from(document.querySelectorAll('[data-nav] > *'), { opacity: 0, y: -16, stagger: 0.07, duration: 0.7, clearProps: 'all' }, 'in+=0.5')
        .call(() => { introPlayed = true; });

      gsap.to(q('[data-scroll-line]'), { yPercent: 200, duration: 1.6, repeat: -1, ease: 'power2.inOut' });
      gsap.to(q('[data-depth]'), { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      return () => headline.revert();
    });
    mm.add(DESKTOP_MOTION, () => {
      const el = root.current!;
      gsap.to(el.querySelectorAll('[data-copy]'), { y: -90, opacity: 0, ease: 'none', scrollTrigger: { trigger: el, start: '15% top', end: '75% top', scrub: true } });
      const movers = gsap.utils.toArray<HTMLElement>('[data-drift]', el).map((node) => ({
        k: Number(node.dataset.drift),
        x: gsap.quickTo(node, 'x', { duration: 1.1, ease: 'power3' }),
        y: gsap.quickTo(node, 'y', { duration: 1.1, ease: 'power3' }),
      }));
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const dx = e.clientX / window.innerWidth - 0.5;
        const dy = e.clientY / window.innerHeight - 0.5;
        movers.forEach((m) => { m.x(dx * m.k); m.y(dy * m.k * 0.4); });
      };
      el.addEventListener('pointermove', move);
      return () => el.removeEventListener('pointermove', move);
    });
  }, { scope: root });

  return (
    <section ref={root} id="home" tabIndex={-1} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink lg:block lg:h-[100svh] lg:min-h-[44rem]">
      <div ref={loader} aria-hidden="true" className="fixed inset-0 z-[85] hidden flex-col justify-end bg-ink p-6 lg:p-12">
        <div className="flex items-end justify-between gap-4"><span className="label pb-3">{profile.name}</span><b className="display text-[18vw] tabular-nums lg:text-[10vw]">000</b></div>
        <i className="mt-4 block h-px origin-left bg-lime" />
      </div>

      {/* Visual: portal arcs and portrait */}
      <div data-depth className="relative order-1 bg-ink h-[62svh] min-h-[24rem] lg:absolute lg:inset-0 lg:h-auto">
        <div data-drift="-22" className="absolute inset-0">
          <div className="absolute left-1/2 top-[8%] h-[70%] w-[min(90vw,46rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(120_150_160/.17),transparent)]" />
          <svg aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMax meet" className="absolute bottom-0 left-[-40%] h-full w-[180%] text-bone lg:left-0 lg:w-full" fill="none" stroke="currentColor">
            {arcs.map(({ r, top, opacity }) => (
              <path key={r} data-arc pathLength={1} strokeDasharray="1 1" strokeOpacity={opacity} d={`M${500 - r} 1000V${top + r * 1.25}C${500 - r} ${top + r * 0.45} ${500 - r * 0.58} ${top} 500 ${top}S${500 + r} ${top + r * 0.45} ${500 + r} ${top + r * 1.25}V1000`} />
            ))}
          </svg>
        </div>
        <div data-drift="14" className="mix-blend-lighten absolute inset-x-0 bottom-0 flex h-full justify-center lg:top-auto lg:h-[91%]">
          <img
            data-portrait
            src="/images/portrait-night-948.webp"
            srcSet="/images/portrait-night-640.webp 640w, /images/portrait-night-948.webp 948w"
            sizes="(max-width: 767px) 100vw, 34rem"
            width={948}
            height={1659}
            alt="Carl James Avenido in a white suit, loosened red tie and dark sunglasses"
            fetchPriority="high"
            className="portrait-fade grayscale h-full w-full max-w-[34rem] object-cover object-[50%_20%] lg:w-auto lg:max-w-none"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink from-15% to-transparent lg:hidden" />
        <Crosses className="hidden lg:block" points={[[22, 52], [24, 52], [76, 52], [78, 52], [24, 66], [76, 66], [37, 17], [63, 17]]} />
      </div>

      {/* Copy */}
      <div data-copy className="shell relative z-20 order-3 grid gap-6 pb-12 pt-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-[5rem] lg:grid-cols-[1fr_minmax(15rem,30vw)_1fr] lg:gap-x-4 lg:gap-y-0 lg:pb-0 lg:pt-0">
        <div className="label hidden grid-cols-4 gap-4 border-t border-white/15 pt-4 lg:col-span-3 lg:grid">
          <span data-fade>{profile.name}</span>
          <span data-fade className="text-lime">Laravel &amp;<br />Full-stack</span>
          <span data-fade className="text-lime">Shopify &amp;<br />WordPress</span>
          <span data-fade className="text-right tabular-nums"><LocalTime /></span>
        </div>
        <h1 className="display text-[clamp(2.4rem,11.5vw,4.5rem)] lg:mt-[5vh] lg:text-[clamp(2.1rem,3.9vw,4.6rem)]">
          <span data-headline className="block">Design</span>
          <span data-headline className="block">minded.</span>
          <span data-headline className="block text-lime">Code driven.</span>
          <span className="sr-only"> {profile.name}, {profile.role}.</span>
        </h1>
        <div className="lg:pointer-events-auto lg:col-start-3 lg:mt-[clamp(0rem,14vh-5.5rem,3.5rem)] lg:max-w-[20rem] lg:justify-self-end">
          <p data-fade className="text-[0.95rem] leading-relaxed text-bone/75">
            I’m {profile.first}, a web developer in Cebu. I take websites and web apps from Figma to launch: Laravel systems, Shopify storefronts and WordPress sites that work on every screen.
          </p>
          <div data-fade className="mt-6 flex flex-wrap gap-3 lg:[@media(max-height:820px)]:mt-4 lg:[@media(max-height:820px)]:[&_.btn]:min-h-10 lg:[@media(max-height:820px)]:[&_.btn]:px-3">
            <Magnetic><TLink to="/#work" className="btn btn-solid label">View projects <ArrowDown aria-hidden="true" className="size-4" /></TLink></Magnetic>
            <Magnetic><TLink to="/#contact" className="btn label">Get in touch <ArrowUpRight aria-hidden="true" className="size-4" /></TLink></Magnetic>
          </div>
        </div>
      </div>

      {/* Oversized surname: difference blend turns it dark where it crosses the white suit */}
      <p aria-hidden="true" className="shell pointer-events-none relative z-10 order-2 -mt-[15vw] text-bone mix-blend-difference lg:absolute lg:inset-x-0 lg:bottom-[4.5rem] lg:mt-0">
        <span data-script className="display mb-[0.3em] block text-[clamp(1.4rem,2.8vw,2.9rem)] leading-none">{profile.first}</span>
        <span className="block">
          <span ref={nameRef} className="display inline-block whitespace-nowrap pr-[0.05em] text-[22vw] !leading-[0.76]">
            {[...profile.last].map((c, i) => (
              <span key={i} className="inline-block overflow-hidden pr-[0.045em] align-top -mr-[0.045em]"><span data-char className="inline-block">{c.toUpperCase()}</span></span>
            ))}
          </span>
        </span>
      </p>

      <div data-fade className="shell label absolute inset-x-0 bottom-4 z-20 hidden items-center justify-between gap-4 text-bone/70 lg:flex">
        <span className="w-1/3">{profile.role} — Portfolio</span>
        <TLink to="/#about" className="flex items-center gap-3">
          Scroll
          <span aria-hidden="true" className="relative block h-9 w-px overflow-hidden bg-white/20"><span data-scroll-line className="absolute inset-x-0 -top-full block h-full bg-lime" /></span>
        </TLink>
        <span className="w-1/3 text-right">{profile.availability}</span>
      </div>
    </section>
  );
}
