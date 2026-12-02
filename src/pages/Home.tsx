import { useEffect } from 'react';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Work } from '../sections/Work';
import { Expertise } from '../sections/Expertise';
import { Process } from '../sections/Process';
import { Experience } from '../sections/Experience';
import { Contact } from '../sections/Contact';

export default function Home() {
  useEffect(() => { document.title = 'Carl James Avenido — Web Developer in Cebu | Laravel, Shopify, WordPress'; }, []);
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Expertise />
      <Process />
      <Experience />
      <Contact />
    </>
  );
}
