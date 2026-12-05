import { useState } from 'react';
import Tile from './Tile.jsx';
import DetailDialog from './DetailDialog.jsx';

// One section of tiles (Experience, University Projects, Hobby Projects, Hackathons).
// Clicking a tile opens its full details in a dialog.
export default function TileSection({ id, title, items }) {
  const [openItem, setOpenItem] = useState(null);

  return (
    <section id={id} className="section">
      <div className="section-head" data-reveal>
        <h2>{title}</h2>
      </div>

      <ul className="card-grid">
        {items.map((item, index) => (
          <li key={item.id} data-reveal style={{ '--d': index }}>
            <Tile item={item} onOpen={() => setOpenItem(item)} />
          </li>
        ))}
      </ul>

      <DetailDialog item={openItem} onClose={() => setOpenItem(null)} />
    </section>
  );
}
