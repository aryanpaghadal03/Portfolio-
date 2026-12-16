import Hero from '../components/sections/Hero';
import TechMarquee from '../components/sections/TechMarquee';
import About from '../components/sections/About';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';
import Contact from '../components/sections/Contact';

function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}

export default Home;
