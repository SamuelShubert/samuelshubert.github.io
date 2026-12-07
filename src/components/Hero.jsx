import { siGithub } from 'simple-icons';
import { TypeAnimation } from 'react-type-animation';
import site from '../data/site.json';
import { assetUrl } from '../assetUrl.js';
import BrandIcon from './BrandIcon.jsx';
import ExternalLink from './ExternalLink.jsx';

// CodePen's cube mark, as used in the header of codepen.io.
const CODEPEN_ICON = {
  viewBox: '0 0 100 100',
  path: 'M100 34.2c-.4-2.6-3.3-4-5.3-5.3-3.6-2.4-7.1-4.7-10.7-7.1-8.5-5.7-17.1-11.4-25.6-17.1-2-1.3-4-2.7-6-4-1.4-1-3.3-1-4.8 0-5.7 3.8-11.5 7.7-17.2 11.5L5.2 29C3 30.4.1 31.8 0 34.8c-.1 3.3 0 6.7 0 10v16c0 2.9-.6 6.3 2.1 8.1 6.4 4.4 12.9 8.6 19.4 12.9 8 5.3 16 10.7 24 16 2.2 1.5 4.4 3.1 7.1 1.3 2.3-1.5 4.5-3 6.8-4.5 8.9-5.9 17.8-11.9 26.7-17.8l9.9-6.6c.6-.4 1.3-.8 1.9-1.3 1.4-1 2-2.4 2-4.1V37.3c.1-1.1.2-2.1.1-3.1 0-.1 0 .2 0 0zM54.3 12.3 88 34.8 73 44.9 54.3 32.4zm-8.6 0v20L27.1 44.8 12 34.8zM8.6 42.8 19.3 50 8.6 57.2zm37.1 44.9L12 65.2l15-10.1 18.6 12.5v20.1zM50 60.2 34.8 50 50 39.8 65.2 50zm4.3 27.5v-20l18.6-12.5 15 10.1zm37.1-30.5L80.7 50l10.8-7.2z',
};

// icon: an SVG logo path (Simple Icons or the brand's own), drawn in the text colour.
// image: an official logo file from public/images/brands.
const LINKS = [
  { key: 'github', label: 'GitHub', icon: siGithub },
  { key: 'linkedin', label: 'LinkedIn', image: 'images/brands/linkedin-in-white.webp' },
  { key: 'codepen', label: 'CodePen', icon: CODEPEN_ICON },
];

function LinkContent({ link }) {
  return (
    <>
      {link.icon && <BrandIcon icon={link.icon} />}
      {link.image && <img className="brand-image" src={assetUrl(link.image)} alt="" />}
      {link.label}
    </>
  );
}

// The name types itself out once on page load, then calls onNameTyped so the rest can appear.
// With reduced motion it is shown straight away.
export default function Hero({ animateName, onNameTyped }) {
  return (
    <section id="top" className="hero" data-reveal>
      <div className="hero-text">
        <h1 className="hero-name">
          {animateName ? (
            <>
              <span className="visually-hidden">{site.name}</span>
              {/* Invisible full name keeps the space, so nothing jumps while typing. */}
              <span className="hero-name-ghost" aria-hidden="true">{site.name}</span>
              <span className="hero-name-typed" aria-hidden="true">
                <TypeAnimation
                  wrapper="span"
                  speed={40}
                  cursor={false}
                  sequence={[400, site.name, onNameTyped]}
                />
              </span>
            </>
          ) : (
            site.name
          )}
        </h1>
        {site.tagline && <p className="hero-tagline">{site.tagline}</p>}
        <p className="hero-role">{site.role}</p>
        {site.school && <p className="hero-school">{site.school}</p>}
        {site.location && <p className="hero-location">{site.location}</p>}
        <p className="hero-intro">{site.intro}</p>

        <ul className="link-row hero-links">
          {LINKS.filter((link) => site.links[link.key]).map((link) => (
            <li key={link.key}>
              <ExternalLink className="pill glass" href={site.links[link.key]}>
                <LinkContent link={link} />
              </ExternalLink>
            </li>
          ))}
          {site.links.cv && (
            <li>
              <ExternalLink className="pill glass" href={assetUrl(site.links.cv)}>CV</ExternalLink>
            </li>
          )}
        </ul>
      </div>

      {site.photo && (
        <div className="hero-photo glass">
          <img src={assetUrl(site.photo)} alt={site.name} />
        </div>
      )}
    </section>
  );
}
