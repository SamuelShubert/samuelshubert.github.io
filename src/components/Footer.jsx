import { useState } from 'react';
import { assetUrl } from '../assetUrl.js';
import ExternalLink from './ExternalLink.jsx';
import Modal from './Modal.jsx';

export default function Footer() {
  const [creditsOpen, setCreditsOpen] = useState(false);

  return (
    <footer className="site-footer">
      <button
        type="button"
        className="footer-link"
        onClick={() => setCreditsOpen(true)}
        aria-haspopup="dialog"
      >
        Credits &amp; privacy
      </button>

      <Modal open={creditsOpen} onClose={() => setCreditsOpen(false)} labelledBy="credits-title">
        <h3 id="credits-title">Credits &amp; privacy</h3>

        <h4>Fonts</h4>
        <p>
          Silkscreen for my name, Bricolage Grotesque for headings and Source Serif 4 for text, all
          under the SIL Open Font License and served from this site.
        </p>

        <h4>Icons</h4>
        <p>
          Interface icons from <ExternalLink href="https://lucide.dev">Lucide</ExternalLink> (ISC
          license). The GitHub logo from <ExternalLink href="https://simpleicons.org">Simple Icons</ExternalLink>{' '}
          (CC0). The LinkedIn logo is the official file from LinkedIn&apos;s brand page, and the CodePen
          logo is CodePen&apos;s own cube mark. All logos remain trademarks of their owners and only link
          to my profiles.
        </p>

        <h4>Background</h4>
        <p>
          Side Rays from <ExternalLink href="https://www.reactbits.dev">React Bits</ExternalLink>.
        </p>

        <h4>Animation</h4>
        <p>
          The typed name uses{' '}
          <ExternalLink href="https://github.com/maxeth/react-type-animation">react-type-animation</ExternalLink>,
          under the MIT License.
        </p>

        <h4>Privacy</h4>
        <p>
          This site sets no cookies and doesn&apos;t track you. It&apos;s hosted on GitHub Pages, which logs
          visitors&apos; IP addresses for security. Everything else, fonts included, is served from this
          site, so no other company sees your visit.
        </p>

        <div className="link-row">
          <ExternalLink className="pill glass" href={assetUrl('third-party-licenses.txt')}>
            Full license texts
          </ExternalLink>
        </div>
      </Modal>
    </footer>
  );
}
