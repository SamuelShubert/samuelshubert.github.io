import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

// A section folded away by default. Uses <details>, so it opens and closes without JavaScript.
// It also opens by itself when the address points at it, for example from a header link.
export default function Collapsible({ id, title, className, children }) {
  const detailsRef = useRef(null);

  useEffect(() => {
    function openIfTargeted() {
      if (window.location.hash === `#${id}` && detailsRef.current) {
        detailsRef.current.open = true;
      }
    }
    openIfTargeted();
    window.addEventListener('hashchange', openIfTargeted);
    return () => window.removeEventListener('hashchange', openIfTargeted);
  }, [id]);

  const classes = className ? `section collapsible ${className}` : 'section collapsible';

  return (
    <section id={id} className={classes} data-reveal>
      <details ref={detailsRef}>
        <summary className="collapsible-summary glass">
          <h2>{title}</h2>
          <ChevronDown className="collapsible-chevron" size={18} strokeWidth={1.8} aria-hidden="true" />
        </summary>
        {children}
      </details>
    </section>
  );
}
