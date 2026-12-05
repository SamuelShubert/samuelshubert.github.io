import { ChevronDown } from 'lucide-react';

// A section folded away by default. Uses <details>, so it opens and closes without JavaScript.
// subtle: a quieter, centred version for low-key sections.
export default function Collapsible({ id, title, subtle = false, children }) {
  const className = subtle ? 'section collapsible collapsible-subtle' : 'section collapsible';

  return (
    <section id={id} className={className} data-reveal>
      <details>
        <summary className="collapsible-summary glass">
          <h2>{title}</h2>
          <ChevronDown className="collapsible-chevron" size={subtle ? 18 : 22} strokeWidth={1.8} aria-hidden="true" />
        </summary>
        {children}
      </details>
    </section>
  );
}
