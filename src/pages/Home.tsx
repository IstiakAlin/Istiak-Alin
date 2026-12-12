import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Projects } from '../components/Projects';
import { Services } from '../components/Services';
import { Skills } from '../components/Skills';
import { Research } from '../components/Research';
import { Experience } from '../components/Experience';
import { Achievements } from '../components/Achievements';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { Blog } from '../components/Blog';
import { Contact } from '../components/Contact';

interface HomeProps {
  onNavigate: (to: string, hash?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <main>
      <Hero onExploreWork={() => onNavigate('/', 'projects')} />
      <About onMoreAbout={() => onNavigate('/', 'research')} />
      <Projects onOpenProject={(slug) => onNavigate(`/projects/${slug}`)} />
      <Services />
      <Skills />
      <Research />
      <Experience />
      <Achievements />
      <Testimonials />
      <FAQ />
      <Blog onOpenArticle={(slug) => onNavigate(`/articles/${slug}`)} />
      <Contact />
    </main>
  );
}
