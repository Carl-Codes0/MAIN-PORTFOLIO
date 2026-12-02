import { useRef } from 'react';
import { useReveals } from '../lib/useReveals';
import { SectionHead } from '../components/ui';

const facts = [
  ['Based in', 'Talisay City, Cebu'],
  ['Now', 'Web Developer at Pixel DevCode'],
  ['Studied', 'BS Industrial Technology, 2026'],
  ['Record', 'Dean’s Lister, 1st to 4th year'],
  ['Also', 'Media Relations Officer, JCO-Cognitia'],
  ['Interests', 'Interface design, e-commerce, booking and payments'],
];

export function About() {
  const root = useRef<HTMLElement>(null);
  useReveals(root);
  return (
    <section ref={root} id="about" tabIndex={-1} className="on-light shell section bg-paper text-ink">
      <div className="wrap grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <figure className="md:col-span-5">
          <div data-mask className="mx-auto aspect-[4/5] max-w-sm overflow-hidden bg-[#e4e5e7] md:max-w-none">
            <img src="/images/portrait-studio-784.webp" srcSet="/images/portrait-studio-480.webp 480w, /images/portrait-studio-784.webp 784w" sizes="(max-width: 767px) 90vw, 30rem" width={784} height={1100} loading="lazy" decoding="async" alt="Studio portrait of Carl James Avenido in a dark jacket and red tie" className="size-full object-cover object-top" />
          </div>
        </figure>

        <div className="md:col-span-7">
          <SectionHead light eyebrow="About" title="Design to" accent="deployment." />
          <div className="mt-6 max-w-2xl space-y-4 leading-relaxed md:text-lg">
            <p data-reveal>I’m a web developer working with agency clients. I build and maintain WordPress sites, customize Shopify stores and develop Laravel applications with accounts, payments, bookings and admin dashboards.</p>
            <p data-reveal className="text-smoke">My approach is simple. Plan the interface in Figma, write code someone else can follow, check it on real screen sizes, and stay with a bug until I understand why it happened.</p>
          </div>
          <dl className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div data-reveal key={k} className="border-t border-ink/15 py-4">
                <dt className="label text-smoke">{k}</dt>
                <dd className="mt-1 text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
