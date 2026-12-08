import SideRays from './SideRays.jsx';

// Animated Side Rays background behind every page (main page and 404).
export default function Backdrop() {
  return (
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
  );
}
