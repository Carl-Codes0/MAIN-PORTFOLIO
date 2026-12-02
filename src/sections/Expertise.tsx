import { useRef, useState } from 'react';
import { expertise } from '../data/profile';
import { useReveals } from '../lib/useReveals';
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap';
import { SectionHead } from '../components/ui';

const ticker = ['Laravel', 'Shopify', 'WordPress', 'MySQL', 'Tailwind CSS', 'Figma', 'JavaScript', 'PHP'];

function Group({ group }: { group: (typeof expertise)[number] }) {
  const [note, setNote] = useState<string>(group.note);
  return (
    <div data-reveal className="flex flex-col bg-ink p-4 md:p-6">
      <h3 className="label text-lime">{group.title}</h3>
      <ul onMouseLeave={() => setNote(group.note)} className="group/list mt-4">
        {group.skills.map(([name, detail]) => (
          <li key={name} className="border-t border-white/10">
            <button type="button" onMouseEnter={() => setNote(detail)} onFocus={() => setNote(detail)} onClick={() => setNote(detail)} className="display flex w-full items-center justify-between py-2.5 text-left text-sm md:py-3 md:text-lg transition-colors duration-300 group-hover/list:text-bone/40 hover:!text-lime focus-visible:!text-lime">
              {name}
              <span aria-hidden="true" className="text-sm font-light">×</span>
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-auto min-h-[4rem] border-t border-white/10 pt-4 text-sm leading-relaxed text-fog">{note}</p>
    </div>
  );
}

export function Expertise() {
  const root = useRef<HTMLElement>(null);
  const band = useRef<HTMLDivElement>(null);
  useReveals(root);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(band.current, { xPercent: 0 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: band.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="expertise" tabIndex={-1} className="overflow-hidden border-t border-white/10 bg-ink">
      <div className="shell section">
        <div className="wrap">
          <SectionHead eyebrow="Expertise" title="The" accent="toolkit" note="Hover, tap or tab through a skill to see how I use it." />
          <div className="mt-10 grid gap-px border border-white/10 bg-white/10 grid-cols-2 lg:grid-cols-4">
            {expertise.map((g) => <Group key={g.title} group={g} />)}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="bg-lime py-3 text-ink">
        <div ref={band} className="display flex w-max whitespace-nowrap text-xl md:text-2xl">
          {[...ticker, ...ticker, ...ticker].map((t, i) => <span key={i} className="px-3">{t} <span className="pl-5">×</span></span>)}
        </div>
      </div>
    </section>
  );
}
