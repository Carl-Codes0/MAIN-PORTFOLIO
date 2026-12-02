# Carl James Avenido — Portfolio

React, Vite, TypeScript, Tailwind CSS, GSAP (ScrollTrigger, SplitText) and Lenis.

## Run

```bash
npm install
npm run dev       # local development
npm run build     # type-check and build to dist/
npm run preview   # serve the build
npm run assets    # regenerate WebP images and the social card from assets-src/
```

## Edit the content

| What | Where |
| --- | --- |
| Name, email, social links, skills, principles | `src/data/profile.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Experience timeline | `src/sections/Experience.tsx` |
| About facts | `src/sections/About.tsx` |

- Add `liveUrl` or `repoUrl` to a project and the links appear.
- Add `year` when known.
- For extra case-study screens, put the original in `assets-src/`, add a line to `scripts/optimize-images.mjs`, run `npm run assets`, then list it in `desktopShots` or `mobileShots`.

## Deploy (Vercel)

1. Import the project into Vercel. `vercel.json` already handles client-side routes.
2. For the contact form, set `RESEND_API_KEY` and `CONTACT_TO` (see `.env.example`). Without them the form offers a pre-filled email instead. The function in `api/contact.ts` does not run under `npm run dev`.
3. Once you have the final domain, change `og:image` in `index.html` to an absolute URL.

## Motion

Scroll effects are declared with data attributes (`data-split`, `data-reveal`, `data-mask`); see `src/lib/useReveals.ts`. All motion is disabled for visitors who prefer reduced motion.
