import { assetUrl } from '../assetUrl.js';
import Badges from './Badges.jsx';
import ExternalLink from './ExternalLink.jsx';
import Modal from './Modal.jsx';
import TitleIcon from './TitleIcon.jsx';

// Full details of a tile, shown in a modal.
export default function DetailDialog({ item, onClose }) {
  const titleId = item ? `${item.id}-title` : undefined;
  const caseStudy = Boolean(item?.problem);

  return (
    <Modal open={Boolean(item)} onClose={onClose} labelledBy={titleId}>
      {item && (
        <>
          <p className="meta">
            {item.period && <span>{item.period}</span>}
            {item.context && <span>{item.context}</span>}
          </p>
          <h3 id={titleId}>
            <TitleIcon name={item.icon} size={26} />
            {item.title}
          </h3>
          {item.type && <p className="meta">{item.type}</p>}
          {item.subtitle && <p className="detail-subtitle">{item.subtitle}</p>}
          <Badges badges={item.badges} className="detail-badges" longLabels />

          {item.images.length > 0 && (
            <div className="detail-images">
              {item.images.map((image) => (
                <img key={image.src} src={assetUrl(image.src)} alt={image.alt} />
              ))}
            </div>
          )}

          {/* Items with a "problem" are told as problem, what I did, then result. */}
          {caseStudy ? (
            <>
              <h4>Problem</h4>
              <p>{item.problem}</p>
              {(item.description || item.role) && <h4>What I did</h4>}
              {item.description && <p>{item.description}</p>}
              {item.role && <p className="detail-role">{item.role}</p>}
              {item.result && (
                <>
                  <h4>Result</h4>
                  <p>{item.result}</p>
                </>
              )}
            </>
          ) : (
            <>
              {item.description && <p>{item.description}</p>}
              {item.role && <p className="detail-role">{item.role}</p>}
              {item.result && <p className="detail-result">{item.result}</p>}
            </>
          )}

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
