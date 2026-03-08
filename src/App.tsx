import { Layout } from './components/ui/Layout';
import { Hero } from './components/sections/Hero';
import { Expertise } from './components/sections/Expertise';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Philosophy, Contact } from './components/sections/Final';

export default function App() {
  return (
    <Layout>
      <Hero />
      <Expertise />
      <Experience />
      <Projects />
      <Philosophy />
      <Contact />
    </Layout>
  );
}
