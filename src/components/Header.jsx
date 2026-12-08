import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import site from '../data/site.json';

const SECTIONS = [
  { id: 'experience', label: 'Education & Experience' },
  { id: 'university-projects', label: 'University Projects' },
  { id: 'hobby-projects', label: 'Hobby Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'skills', label: 'Tech Skills' },
];

export default function Header() {
  // Only used on small screens, where the links fold into a menu.
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-header-bar glass" data-open={menuOpen || undefined}>
        <a className="site-mark" href="#top" onClick={closeMenu}>{site.name}</a>

        <button
          type="button"
          className="menu-button icon-button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen
            ? <X size={20} strokeWidth={1.8} aria-hidden="true" />
            : <Menu size={20} strokeWidth={1.8} aria-hidden="true" />}
        </button>

        <nav id="site-nav" aria-label="Sections">
          {SECTIONS.map((section) => (
            <a key={section.id} href={`#${section.id}`} onClick={closeMenu}>
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
