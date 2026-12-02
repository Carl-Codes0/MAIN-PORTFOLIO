import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { archive, caseStudies, type CaseStudy, type Project } from '../data/projects';
import { useReveals } from '../lib/useReveals';
import { TLink } from '../lib/transition';
import { ExtLink, Picture, SectionHead } from '../components/ui';

const backdrops = ['bg-[#1b140d]', 'bg-[#f2d79f]'];

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.repoUrl) return null;
  return (
    <p className="mt-3 flex gap-5">
      {project.liveUrl && <ExtLink href={project.liveUrl} className="label">Live site</ExtLink>}
      {project.repoUrl && <ExtLink href={project.repoUrl} className="label">Source</ExtLink>}
    </p>
  );
}

function Feature({ project, index }: { project: CaseStudy; index: number }) {
  const to = `/work/${project.slug}`;
  return (
    <article data-reveal className="flex flex-col border border-white/10 bg-coal transition-colors duration-500 hover:border-white/25">
      <TLink to={to} data-cursor="Open" aria-label={`Open the ${project.title} case study`} className={`group block overflow-hidden p-5 md:p-8 ${backdrops[index % backdrops.length]}`}>
        <div data-mask className="aspect-[2/1] overflow-hidden shadow-[0_24px_48px_-20px_rgb(0_0_0/.6)]">
          <Picture shot={project.cover} sizes="(max-width: 1023px) 90vw, 36rem" className="size-full object-cover transition-[scale] duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105" />
        </div>
      </TLink>
      <div className="flex flex-1 flex-col p-5 md:p-7">
        <p className="label text-lime">{project.category}{project.year && ` — ${project.year}`}</p>
        <h3 className="display mt-2 text-3xl md:text-4xl">
          <TLink to={to} className="transition-colors hover:text-lime">{project.title}</TLink>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-bone/70">{project.summary}</p>
        <p className="mt-3 text-xs text-fog">{project.stack.join(' · ')}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <TLink to={to} className="label group inline-flex min-h-11 items-center gap-2">
            <span className="u-link">View case study</span>
            <ArrowRight aria-hidden="true" className="size-4 text-lime transition-[translate] duration-300 group-hover:translate-x-1" />
          </TLink>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const root = useRef<HTMLElement>(null);
  useReveals(root);
  return (
    <section ref={root} id="work" tabIndex={-1} className="shell section bg-ink">
      <div className="wrap">
        <SectionHead eyebrow="Selected work" title="Featured" accent="projects" note="Two builds in depth, plus a few more. Agency client work is confidential, so it isn’t shown here." />
        <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {caseStudies.map((p, i) => <Feature key={p.slug} project={p} index={i} />)}
        </div>

        <h3 data-reveal className="label mt-14 border-t border-white/10 pt-6 text-fog">More builds</h3>
        <ul className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {archive.map((p) => (
            <li data-reveal key={p.slug}>
              <div className="group aspect-[3/2] overflow-hidden border border-white/10 bg-coal">
                <Picture shot={p.cover} sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 18rem" className="size-full object-cover object-top transition-[filter,scale] duration-700 group-hover:scale-105 lg:grayscale lg:group-hover:grayscale-0" />
              </div>
              <h4 className="display mt-3 text-lg">{p.title}</h4>
              <p className="label mt-1 text-lime">{p.category}</p>
              <p className="mt-2 text-sm leading-relaxed text-bone/65">{p.summary}</p>
              {(p.stack.length > 0 || p.year) && <p className="mt-2 text-xs text-fog">{[...p.stack, p.year].filter(Boolean).join(' · ')}</p>}
              <ProjectLinks project={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
