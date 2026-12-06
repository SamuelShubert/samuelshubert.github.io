import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

// Small arrow at the bottom of the screen that hints there is more below.
// It fades out as soon as the visitor starts scrolling.
export default function ScrollHint({ target }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setHidden(window.scrollY > 40);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      className="scroll-hint icon-button glass"
      href={`#${target}`}
      aria-label="Scroll to content"
      data-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <ChevronDown size={22} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}
