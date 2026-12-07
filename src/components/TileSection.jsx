import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import Tile from './Tile.jsx';
import DetailDialog from './DetailDialog.jsx';

// One section of tiles (Education and Experience, University Projects, Hobby Projects, Hackathons).
// Clicking a tile opens its full details in a dialog.
// On desktop the tiles sit in one row that scrolls sideways, with a fade and an arrow
// on each side that still has tiles to show. On smaller screens it is a normal grid
// and the arrows are hidden by CSS.
export default function TileSection({ id, title, items }) {
  const [openItem, setOpenItem] = useState(null);
  const [moreLeft, setMoreLeft] = useState(false);
  const [moreRight, setMoreRight] = useState(false);
  // Desktop only: show every tile in a grid instead of the sideways row.
  const [expanded, setExpanded] = useState(false);
  const rowRef = useRef(null);
  const listId = `${id}-tiles`;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) {
      return undefined;
    }

    // A couple of pixels of slack, because scroll positions can be fractional.
    function updateEdges() {
      const maxScroll = row.scrollWidth - row.clientWidth;
      setMoreLeft(row.scrollLeft > 2);
      setMoreRight(row.scrollLeft < maxScroll - 2);
    }

    updateEdges();
    row.addEventListener('scroll', updateEdges, { passive: true });
    const resizeObserver = new ResizeObserver(updateEdges);
    resizeObserver.observe(row);
    return () => {
      row.removeEventListener('scroll', updateEdges);
      resizeObserver.disconnect();
    };
  }, []);

  function scrollRow(direction) {
    const row = rowRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollBy({
      left: direction * row.clientWidth * 0.8,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <section id={id} className="section">
      <div className="section-head tile-section-head" data-reveal>
        <h2>{title}</h2>
        {/* Only shown when the row has tiles out of view, or is already expanded. */}
        {(expanded || moreLeft || moreRight) && (
          <button
            type="button"
            className="section-toggle pill glass"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((open) => !open)}
          >
            {expanded
              ? <Minimize2 size={16} strokeWidth={1.8} aria-hidden="true" />
              : <Maximize2 size={16} strokeWidth={1.8} aria-hidden="true" />}
            {expanded ? 'Collapse' : 'Expand'}
          </button>
        )}
      </div>

      <div
        className="tile-row-wrap"
        data-more-left={moreLeft || undefined}
        data-more-right={moreRight || undefined}
      >
        {/* A grid on phones and tablets. On desktop one horizontally scrolling row,
            unless the section is expanded. It can only be focused (for arrow-key
            scrolling) while there are tiles out of view. */}
        <ul
          ref={rowRef}
          id={listId}
          className={expanded ? 'card-grid' : 'card-grid tile-row'}
          aria-label={title}
          tabIndex={moreLeft || moreRight ? 0 : undefined}
        >
          {items.map((item, index) => (
            <li key={item.id} data-reveal style={{ '--d': index }}>
              <Tile item={item} onOpen={() => setOpenItem(item)} />
            </li>
          ))}
        </ul>

        {moreLeft && (
          <button
            type="button"
            className="tile-row-arrow tile-row-arrow-left icon-button glass"
            aria-label={`Scroll ${title} left`}
            onClick={() => scrollRow(-1)}
          >
            <ChevronLeft size={22} strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}
        {moreRight && (
          <button
            type="button"
            className="tile-row-arrow tile-row-arrow-right icon-button glass"
            aria-label={`Scroll ${title} right`}
            onClick={() => scrollRow(1)}
          >
            <ChevronRight size={22} strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}
      </div>

      <DetailDialog item={openItem} onClose={() => setOpenItem(null)} />
    </section>
  );
}
