import { useRef } from 'react';
import { useReveals } from '../lib/useReveals';
import { SectionHead } from '../components/ui';

const timeline = [
  { when: '04/2026 — Present', title: 'Web Developer', where: 'Pixel DevCode · Web development agency', text: 'WordPress client sites with Divi and Elementor, Shopify store builds, Laravel and MySQL applications, Figma layouts, SEO and GoHighLevel setup.' },
  { when: '06/2022 — 06/2026', title: 'BS Industrial Technology', where: 'Talisay City College · Graduated June 9, 2026', text: 'Hardware and software programming including C, HTML, CSS, JavaScript and PHP. Consistent Dean’s Lister, Seal of Good Student Governance Award and Special Academic Awardee.' },
  { when: 'Leadership', title: 'Media Relations Officer', where: 'JCO-Cognitia Industrial Technology Organization', text: 'Served as an officer of the student technology organization at Talisay City College.' },
];

export function Experience() {
  const root = useRef<HTMLElement>(null);
  useReveals(root);
  return (
    <section ref={root} aria-labelledby="experience-title" className="shell section bg-coal">
      <div className="wrap">
        <SectionHead id="experience-title" eyebrow="Background" title="Experience" />
        <ol className="mt-10">
          {timeline.map((t) => (
            <li data-reveal key={t.title} className="grid gap-2 border-t border-white/10 py-6 md:grid-cols-12 md:gap-6">
              <p className="label text-lime md:col-span-3 md:pt-1">{t.when}</p>
              <div className="md:col-span-4">
                <h3 className="display text-xl !leading-[1.05] md:text-2xl">{t.title}</h3>
                <p className="mt-2 text-sm text-bone/80">{t.where}</p>
              </div>
              <p className="text-sm leading-relaxed text-fog md:col-span-5">{t.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
