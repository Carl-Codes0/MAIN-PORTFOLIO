import { useEffect, useRef, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { caseStudies, type CaseStudy as Study } from '../data/projects';
import { useReveals } from '../lib/useReveals';
import { TLink } from '../lib/transition';
import { ExtLink, Picture } from '../components/ui';
import NotFound from './NotFound';

function Block({ label, title, light = false, children }: { label: string; title: string; light?: boolean; children: ReactNode }) {
  return (
    <section className={`shell py-12 md:py-16 ${light ? 'on-light bg-paper text-ink' : ''}`}>
      <div className="wrap grid gap-6 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <p data-reveal className="label flex items-center gap-3"><span aria-hidden="true" className={`h-px w-8 ${light ? 'bg-ink' : 'bg-lime'}`} />{label}</p>
          <h2 className="display mt-3 text-2xl !leading-[1.05] md:text-3xl"><span data-split className="block">{title}</span></h2>
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {rows.map(([t, d]) => (
        <li data-reveal key={t} className="border-t border-current/15 py-4">
          <h3 className="font-bold">{t}</h3>
          <p className="mt-1 text-sm leading-relaxed opacity-75">{d}</p>
        </li>
      ))}
    </ul>
  );
}

function View({ study }: { study: Study }) {
  const root = useRef<HTMLElement>(null);
  useReveals(root);
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  useEffect(() => { document.title = `${study.title} — Case study | Carl James Avenido`; }, [study]);

  return (
    <article ref={root}>
      <header className="shell pb-10 pt-24 md:pt-28">
        <div className="wrap">
          <TLink to="/#work" className="label inline-flex min-h-11 items-center gap-2"><ArrowLeft aria-hidden="true" className="size-4" /><span className="u-link">All projects</span></TLink>
          <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p data-reveal className="label text-lime">{study.category}</p>
              <h1 className="display mt-3 text-[clamp(2.75rem,7vw,5.5rem)]"><span data-split className="block">{study.title}</span></h1>
              <p data-reveal className="mt-4 max-w-xl text-lg leading-relaxed text-bone/80">{study.headline}</p>
            </div>
            <dl data-reveal className="divide-y divide-white/10 border-y border-white/10 text-sm md:col-span-4 md:col-start-9">
              <div className="flex justify-between gap-6 py-2.5"><dt className="label text-fog">Stack</dt><dd className="text-right">{study.stack.join(' · ')}</dd></div>
              {study.year && <div className="flex justify-between gap-6 py-2.5"><dt className="label text-fog">Year</dt><dd>{study.year}</dd></div>}
              <div className="flex justify-between gap-6 py-2.5"><dt className="label text-fog">Live site</dt><dd>{study.liveUrl ? <ExtLink href={study.liveUrl}>Visit</ExtLink> : 'Not publicly hosted'}</dd></div>
              <div className="flex justify-between gap-6 py-2.5"><dt className="label text-fog">Source</dt><dd>{study.repoUrl ? <ExtLink href={study.repoUrl}>Repository</ExtLink> : 'Not public'}</dd></div>
            </dl>
          </div>
        </div>
      </header>

      <div className="shell pb-4">
        <div data-mask className="wrap overflow-hidden border border-white/10"><Picture shot={study.cover} sizes="(max-width: 1280px) 94vw, 76rem" eager className="h-auto w-full" /></div>
      </div>

      <Block label="Overview" title="The project"><p data-reveal className="text-lg leading-relaxed">{study.overview}</p></Block>

      <Block light label="Problem & objectives" title="What it had to solve">
        <p data-reveal className="text-lg leading-relaxed">{study.problem}</p>
        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
          {study.objectives.map((o) => (
            <li data-reveal key={o} className="flex gap-3 border-t border-ink/15 py-3 text-sm font-semibold"><span aria-hidden="true">×</span>{o}</li>
          ))}
        </ul>
      </Block>

      <Block label="Design & development" title="Direction and process">
        <div className="grid gap-8 sm:grid-cols-2">
          <div data-reveal>
            <h3 className="label text-lime">Design direction</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/80">{study.design}</p>
          </div>
          <div data-reveal>
            <h3 className="label text-lime">Development process</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/80">{study.process}</p>
          </div>
        </div>
        <ul data-reveal aria-label="Technologies" className="mt-8 flex flex-wrap gap-2">
          {study.stack.map((s) => <li key={s} className="label border border-white/20 px-3 py-2">{s}</li>)}
        </ul>
      </Block>

      {study.desktopShots.length + study.mobileShots.length > 0 && (
        <section aria-label="Screens" className="shell bg-coal py-12 md:py-16">
          <div className="wrap space-y-6">
            {study.desktopShots.map((s) => (
              <div data-mask key={s.name} className="overflow-hidden border border-white/10"><Picture shot={s} sizes="(max-width: 1280px) 94vw, 76rem" className="h-auto w-full" /></div>
            ))}
            {study.mobileShots.length > 0 && (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {study.mobileShots.map((s) => <div data-mask key={s.name} className="overflow-hidden"><Picture shot={s} sizes="(max-width: 767px) 45vw, 18rem" className="h-auto w-full" /></div>)}
              </div>
            )}
          </div>
        </section>
      )}

      <div className="border-t border-white/10"><Block label="Key features" title="What’s inside"><Rows rows={study.features} /></Block></div>
      <Block light label="Implementation" title="Under the hood"><Rows rows={study.highlights} /></Block>

      <div className="shell border-b border-white/10">
        <TLink to={`/work/${next.slug}`} data-cursor="Next" className="wrap group flex items-center justify-between gap-4 py-10">
          <span>
            <span className="label block text-fog">Next case study</span>
            <span className="display mt-2 block text-3xl transition-colors group-hover:text-lime md:text-5xl">{next.title}</span>
          </span>
          <ArrowRight aria-hidden="true" className="size-8 shrink-0 text-lime transition-[translate] duration-500 group-hover:translate-x-2" />
        </TLink>
      </div>
    </article>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const study = caseStudies.find((c) => c.slug === slug);
  return study ? <View key={study.slug} study={study} /> : <NotFound />;
}
