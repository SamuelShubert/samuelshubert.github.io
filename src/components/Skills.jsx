import { useEffect, useRef, useState } from 'react';
import skills from '../data/skills.json';

// A skill is either a plain string or { name, deprecated } for one I no longer use.
function skillName(item) {
  return typeof item === 'string' ? item : item.name;
}

function includesQuery(text, query) {
  return text.toLowerCase().includes(query);
}

// Wraps the part of the text that matches the search in <mark>.
function highlight(text, query) {
  if (!query) {
    return text;
  }
  const start = text.toLowerCase().indexOf(query);
  if (start === -1) {
    return text;
  }
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark>{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
}

const DEPRECATED_NOTE = 'used it once, forgot most of it';
const hasDeprecated = skills.some((group) => group.items.some((item) => item.deprecated));

export default function Skills() {
  const [search, setSearch] = useState('');
  const groupRefs = useRef({});

  const query = search.trim().toLowerCase();
  const hasQuery = query.length > 0;

  const results = skills.map((group) => {
    const categoryHit = hasQuery && includesQuery(group.category, query);
    const itemHits = hasQuery ? group.items.filter((item) => includesQuery(skillName(item), query)) : [];
    return {
      ...group,
      categoryHit,
      itemHits,
      isHit: categoryHit || itemHits.length > 0,
    };
  });

  const matchCount = results.reduce((total, group) => total + group.itemHits.length, 0);
  const firstHit = results.find((group) => group.isHit)?.category ?? null;

  // Scroll the first matching group into view, but only if it's off-screen.
  useEffect(() => {
    if (!firstHit) {
      return;
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    groupRefs.current[firstHit]?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'nearest',
    });
  }, [firstHit]);

  let statusText = '';
  if (hasQuery && firstHit) {
    statusText = matchCount === 1 ? '1 skill matches.' : `${matchCount} skills match.`;
    if (matchCount === 0) {
      statusText = 'Showing the matching category.';
    }
  } else if (hasQuery) {
    statusText = `No skills match "${search.trim()}". Try a language or tool, like Java or Docker.`;
  }

  return (
    <section id="skills" className="section skills">
      <div className="section-head" data-reveal>
        <h2>Skills</h2>
      </div>

      <div className="skills-search" data-reveal>
        <label className="visually-hidden" htmlFor="skills-search-input">Search skills</label>
        <input
          id="skills-search-input"
          type="search"
          placeholder="Search my skills"
          autoComplete="off"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <p className="skills-status" role="status">{statusText}</p>
      </div>

      <div className="skills-grid" data-reveal>
        {results.map((group) => (
          <div
            key={group.category}
            ref={(element) => {
              groupRefs.current[group.category] = element;
            }}
            className="skill-group card glass"
            data-state={hasQuery ? (group.isHit ? 'hit' : 'miss') : undefined}
          >
            <h3>{group.categoryHit ? highlight(group.category, query) : group.category}</h3>
            <ul className="dash-list">
              {group.items.map((item) => {
                const name = skillName(item);
                const itemHit = group.itemHits.includes(item);
                const dimmed = hasQuery && !itemHit && !group.categoryHit;
                return (
                  <li key={name} data-dimmed={dimmed || undefined}>
                    <span className={item.deprecated ? 'skill-name-deprecated' : undefined}>
                      {itemHit ? highlight(name, query) : name}
                    </span>
                    {item.deprecated && (
                      <span className="visually-hidden"> ({DEPRECATED_NOTE})</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Visible key for the crossed-out style. Screen readers get the note on each skill instead. */}
      {hasDeprecated && (
        <p className="skills-key" data-reveal aria-hidden="true">
          <span className="skill-name-deprecated">Crossed out</span>: {DEPRECATED_NOTE}.
        </p>
      )}
    </section>
  );
}
