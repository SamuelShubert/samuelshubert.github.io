import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TileSection from './components/TileSection.jsx';
import Skills from './components/Skills.jsx';
import NonTechWork from './components/NonTechWork.jsx';
import DevStack from './components/DevStack.jsx';
import Footer from './components/Footer.jsx';
import SideRays from './components/SideRays.jsx';
import ScrollHint from './components/ScrollHint.jsx';
import { useReveal } from './hooks/useReveal.js';
import projects from './data/projects.json';
import sideProjects from './data/sideProjects.json';
import hackathons from './data/hackathons.json';
import experience from './data/experience.json';

// How long the rest of the hero gets to fade in before the rest of the page follows.
const HERO_TO_PAGE_DELAY = 900;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Page-load intro, in three stages:
// 'name' - only the name is shown while it types itself out,
// 'hero' - the rest of the hero fades in,
// 'page' - the header, sections and footer fade in.
// The stage is put on <html data-intro> and styles.css does the hiding and fading.
function useIntro() {
  const [stage, setStage] = useState(prefersReducedMotion ? 'page' : 'name');

  // Layout effect, so the page is hidden before the first paint and doesn't flash.
  useLayoutEffect(() => {
    document.documentElement.dataset.intro = stage;
  }, [stage]);

  useEffect(() => {
    if (stage !== 'hero') {
      return undefined;
    }
    const timer = window.setTimeout(() => setStage('page'), HERO_TO_PAGE_DELAY);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const onNameTyped = useCallback(() => {
    setStage((current) => (current === 'name' ? 'hero' : current));
  }, []);

  return { animateName: !prefersReducedMotion, onNameTyped };
}

export default function App() {
  useReveal();
  const { animateName, onNameTyped } = useIntro();

  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <SideRays
          rayColor1="#A8C686"
          rayColor2="#93A3BC"
          blend={0.55}
          origin="top-right"
          speed={1.2}
          intensity={1.6}
          spread={2}
          density={5}
          glow={0.8}
          opacity={0.85}
          mouseInfluence={0.35}
        />
      </div>

      <a className="skip-link" href="#main">Skip to content</a>

      <Header />

      <main id="main">
        {/* On wide screens the hero stays put on the left while .content scrolls on the right. */}
        <Hero animateName={animateName} onNameTyped={onNameTyped} />
        <div className="content">
          <TileSection id="experience" title="Education and Experience" items={experience} />
          <TileSection id="university-projects" title="University Projects" items={projects} />
          <TileSection id="hobby-projects" title="Hobby Projects" items={sideProjects} />
          <TileSection id="hackathons" title="Hackathons" items={hackathons} />
          <Skills />
          <NonTechWork />
          <DevStack />
        </div>
      </main>

      <ScrollHint target="experience" />

      <Footer />
    </>
  );
}
