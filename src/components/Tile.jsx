import { Crown } from 'lucide-react';
import { assetUrl } from '../assetUrl.js';
import Badges from './Badges.jsx';

const MAX_TAGS = 3;

// Short card for a project, hackathon or experience item. Clicking it opens the details.
export default function Tile({ item, onOpen }) {
  // Moves the soft highlight inside the tile to follow the pointer.
  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  const cover = item.images[0];
  const shownTags = item.tech.slice(0, MAX_TAGS);
  const hiddenTagCount = item.tech.length - shownTags.length;

  return (
    <button
      type="button"
      className="tile card glass"
      onClick={onOpen}
      onPointerMove={handlePointerMove}
      aria-haspopup="dialog"
    >
      {cover && (
        <img className="tile-cover" src={assetUrl(cover.src)} alt="" loading="lazy" />
      )}

      <span className="meta">
        {item.period && <span>{item.period}</span>}
        {item.context && <span>{item.context}</span>}
      </span>

      <span className="tile-title">
        {item.crown && <Crown className="crown" size={22} strokeWidth={1.8} aria-hidden="true" />}
        {item.title}
      </span>
      {item.level && <span className="meta">{item.level}</span>}

      {/* Bottom row: tags on the left, badges pushed to the bottom right. */}
      {(shownTags.length > 0 || item.badges.length > 0) && (
        <span className="tile-footer">
          {shownTags.length > 0 && (
            <span className="tile-tags">
              {shownTags.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
              {hiddenTagCount > 0 && <span className="tag">+{hiddenTagCount}</span>}
            </span>
          )}
          <Badges badges={item.badges} className="tile-badges" />
        </span>
      )}

      <span className="tile-open" aria-hidden="true">+</span>
    </button>
  );
}
