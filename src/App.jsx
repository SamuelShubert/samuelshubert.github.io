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

export default function App() {
  useReveal();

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
        <Hero />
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
