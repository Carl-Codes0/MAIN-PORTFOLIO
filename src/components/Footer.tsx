import { profile } from '../data/profile';
import { useScroll } from '../lib/scroll';

export function Footer() {
  const { scrollTo } = useScroll();
  return (
    <footer className="shell bg-ink py-6">
      <div className="wrap label flex flex-wrap items-center justify-between gap-4 text-fog">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, TypeScript &amp; GSAP</span>
        <button type="button" onClick={() => scrollTo(0)} className="label min-h-11 text-bone"><span className="u-link">Back to top ↑</span></button>
      </div>
    </footer>
  );
}
