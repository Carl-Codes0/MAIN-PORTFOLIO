import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { profile } from '../data/profile';
import { useReveals } from '../lib/useReveals';
import { ContactForm } from '../components/ContactForm';
import { ExtLink, SectionHead } from '../components/ui';

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useReveals(root);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable; the mailto link remains */
    }
  };

  return (
    <section ref={root} id="contact" tabIndex={-1} className="on-light shell section bg-lime text-ink">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHead light eyebrow="Contact" title="Have an idea?" accent="Let’s make it real." />
          <div data-reveal className="mt-8">
            <p className="label flex items-center gap-3"><span aria-hidden="true" className="size-2 rounded-full bg-ink" />{profile.availability}</p>
            <a href={`mailto:${profile.email}`} className="u-link mt-4 inline-block break-all text-xl font-bold tracking-tight">{profile.email}</a>
            <div>
              <button type="button" onClick={copy} className="label mt-2 inline-flex min-h-11 items-center gap-2">
                {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>
            <p className="mt-4 flex gap-6">
              {profile.socials.map((s) => <ExtLink key={s.label} href={s.href} className="label min-h-11">{s.label}</ExtLink>)}
            </p>
            <p className="mt-2 text-sm font-semibold">{profile.location}</p>
          </div>
        </div>
        <div data-reveal className="md:col-span-6 md:col-start-7"><ContactForm /></div>
      </div>
    </section>
  );
}
