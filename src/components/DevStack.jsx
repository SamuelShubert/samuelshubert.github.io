import stack from '../data/devStack.json';
import Collapsible from './Collapsible.jsx';
import ExternalLink from './ExternalLink.jsx';

// The tech behind this site, for developers who want to build something similar. Folded away by default.
export default function DevStack() {
  return (
    <Collapsible id="website-tech-stack" title="Website Tech Stack" subtle>
      <p className="dev-stack-intro">
        <strong>For devs: like this website?</strong> Here&apos;s everything it&apos;s built with, so you
        can make your own.
      </p>

      <ul className="card-grid dev-stack-grid">
        {stack.map((group) => (
          <li key={group.group} className="dev-stack-group card glass">
            <h3>{group.group}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.name}>
                  {item.url ? (
                    <ExternalLink className="dev-stack-name" href={item.url}>{item.name}</ExternalLink>
                  ) : (
                    <span className="dev-stack-name">{item.name}</span>
                  )}
                  <span className="dev-stack-note">{item.note}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Collapsible>
  );
}
