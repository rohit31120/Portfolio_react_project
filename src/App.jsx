import { lazy, Suspense } from 'react';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import ScrollProgress from './components/ui/ScrollProgress.jsx';
import BackToTop from './components/ui/BackToTop.jsx';
import LoadingScreen from './components/ui/LoadingScreen.jsx';
import CustomCursor from './components/ui/CustomCursor.jsx';
import Hero from './components/sections/Hero.jsx';

// Below-the-fold sections are lazy-loaded to keep the initial bundle lean.
const About = lazy(() => import('./components/sections/About.jsx'));
const Skills = lazy(() => import('./components/sections/Skills.jsx'));
const Projects = lazy(() => import('./components/sections/Projects.jsx'));
const Experience = lazy(() => import('./components/sections/Experience.jsx'));
const Education = lazy(() => import('./components/sections/Education.jsx'));
const Contact = lazy(() => import('./components/sections/Contact.jsx'));

function SectionFallback() {
  return <div className="section min-h-[40vh]" aria-hidden="true" />;
}

function App() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
