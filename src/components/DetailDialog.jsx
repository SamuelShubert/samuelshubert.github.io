import { Crown } from 'lucide-react';
import { assetUrl } from '../assetUrl.js';
import Badges from './Badges.jsx';
import ExternalLink from './ExternalLink.jsx';
import Modal from './Modal.jsx';

// Full details of a tile, shown in a modal.
export default function DetailDialog({ item, onClose }) {
  const titleId = item ? `${item.id}-title` : undefined;

  return (
    <Modal open={Boolean(item)} onClose={onClose} labelledBy={titleId}>
      {item && (
        <>
          <p className="meta">
            {item.period && <span>{item.period}</span>}
            {item.context && <span>{item.context}</span>}
          </p>
          <h3 id={titleId}>
            {item.crown && <Crown className="crown" size={26} strokeWidth={1.8} aria-hidden="true" />}
            {item.title}
          </h3>
          {item.level && <p className="meta">{item.level}</p>}
          {item.subtitle && <p className="detail-subtitle">{item.subtitle}</p>}
          <Badges badges={item.badges} className="detail-badges" />

          {item.images.length > 0 && (
            <div className="detail-images">
              {item.images.map((image) => (
                <img key={image.src} src={assetUrl(image.src)} alt={image.alt} />
              ))}
            </div>
          )}

          {item.description && <p>{item.description}</p>}
          {item.role && <p className="detail-role">{item.role}</p>}
          {item.result && <p className="detail-result">{item.result}</p>}

          {item.tech.length > 0 && (
            <ul className="detail-tags" aria-label="Technologies">
              {item.tech.map((tech) => (
                <li key={tech} className="tag">{tech}</li>
              ))}
            </ul>
          )}

          {item.links.length > 0 && (
            <div className="link-row">
              {item.links.map((link) => (
                <ExternalLink key={link.url} className="pill glass" href={link.url}>
                  {link.label}
                </ExternalLink>
              ))}
            </div>
          )}
        </>
      )}
    </Modal>
  );
}
