import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Marquee from '@/components/Marquee';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Marquee />
      <Contact />
    </main>
  );
}
