import type { RefObject } from 'react';
import { gsap, SplitText, ScrollTrigger, useGSAP, MOTION_OK } from './gsap';

/**
 * Declarative scroll motion for everything inside `scope`:
 *   data-split          line-by-line masked text reveal
 *   data-reveal         fade and rise (elements entering together stagger)
 *   data-mask           image wipes open while settling from a larger scale
 * Content is fully visible without this: every tween starts from a hidden state set here.
 */
export function useReveals(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(scope);

      q('[data-split]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 112,
              duration: 1.1,
              ease: 'power4.out',
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            }),
        });
      });

      const items = q('[data-reveal]');
      if (items.length) {
        gsap.set(items, { opacity: 0, y: 28 });
        ScrollTrigger.batch(items, {
          start: 'top 94%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.08, overwrite: true }),
        });
      }

      q('[data-mask]').forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut' });
        const img = el.querySelector('img');
        if (img) tl.from(img, { scale: 1.3, duration: 1.8 }, 0);
      });
    });
  }, { scope });
}
