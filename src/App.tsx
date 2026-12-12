import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectDetails } from './pages/ProjectDetails';
import { ArticleDetails } from './pages/ArticleDetails';
import { useRoute } from './hooks/useRoute';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const { route, navigate } = useRoute();
  const isHome = route.type === 'home';
  const activeSection = useActiveSection(isHome);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#080808]">
        <Navbar
          activeSection={activeSection}
          isHome={isHome}
          onNavigate={navigate}
        />

        <div className="flex-1">
          {route.type === 'home' && <Home onNavigate={navigate} />}
          {route.type === 'project' && route.slug && (
            <ProjectDetails slug={route.slug} onNavigate={navigate} />
          )}
          {route.type === 'article' && route.slug && (
            <ArticleDetails slug={route.slug} onNavigate={navigate} />
          )}
        </div>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
