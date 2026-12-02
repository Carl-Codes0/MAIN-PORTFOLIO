import { useEffect } from 'react';
import { TLink } from '../lib/transition';

export default function NotFound() {
  useEffect(() => { document.title = 'Page not found | Carl James Avenido'; }, []);
  return (
    <section className="shell flex min-h-[80svh] flex-col items-start justify-center">
      <p className="label text-lime">Page not found</p>
      <h1 className="display mt-4 text-[clamp(2.5rem,7vw,5rem)]">Off the <span className="text-lime">grid</span></h1>
      <p className="mt-4 text-fog">That page doesn’t exist.</p>
      <TLink to="/#home" className="btn btn-solid label mt-8">Back home</TLink>
    </section>
  );
}
