import { useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PageTransition, useScrollMemory } from './components/PageTransition';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Post } from './pages/Post';
import { Project } from './pages/Project';
import { Projects } from './pages/Projects';
import { Writing } from './pages/Writing';
import { normalisePath, pageMeta } from './routes';

export function App() {
  const location = useLocation();
  const path = normalisePath(location.pathname);
  useScrollMemory();

  useEffect(() => {
    const { title, description } = pageMeta(path);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [path]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <PageTransition key={path}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<Project />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/writing/:slug" element={<Post />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  );
}
