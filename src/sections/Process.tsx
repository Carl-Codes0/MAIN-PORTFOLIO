import { useRef } from 'react';
import { ArrowRight, CodeXml, Gauge, MonitorSmartphone, PenTool, ScanSearch, ShieldCheck, Users } from 'lucide-react';
import { principles } from '../data/profile';
import { useReveals } from '../lib/useReveals';
import { TLink } from '../lib/transition';
import { SectionHead } from '../components/ui';

/** One icon per principle, in the same order as the data. */
const icons = [Users, PenTool, CodeXml, MonitorSmartphone, ShieldCheck, Gauge, ScanSearch];

export function Process() {
  const root = useRef<HTMLElement>(null);
  useReveals(root);
  return (
    <section ref={root} aria-labelledby="process-title" className="on-light shell section bg-paper text-ink">
      <div className="wrap">
        <SectionHead light id="process-title" eyebrow="Approach" title="How I" accent="build" />
        <ul className="mt-10 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(([title, text], i) => {
            const Icon = icons[i];
            return (
              <li key={title} className="bg-paper p-5 md:p-6">
                <Icon aria-hidden="true" strokeWidth={1.5} className="size-7" />
                <h3 className="display mt-4 text-lg !leading-[1.05] md:mt-6 md:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-smoke md:mt-3">{text}</p>
              </li>
            );
          })}
          <li className="bg-ink text-bone">
            <TLink to="/#contact" className="flex h-full flex-col justify-between gap-4 p-5 md:min-h-40 md:gap-8 md:p-6">
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-7 text-lime" />
              <span className="display text-xl !leading-[1.05]">Have a project in mind?</span>
            </TLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
