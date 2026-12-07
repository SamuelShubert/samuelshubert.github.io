import { Fragment } from 'react';
import { Keyboard, Sparkles } from 'lucide-react';

// Icon and explanation for each kind of badge. The label itself comes from the JSON.
const KINDS = {
  'pre-ai': { icon: Keyboard, hint: 'Written by hand, before AI coding tools were around' },
  ai: { icon: Sparkles, hint: 'Built with help from AI coding tools' },
};

// Small labels such as "Hand-coded, pre-AI" or "Built with AI".
// On tiles the explanation is a hover tooltip. With showHints (the popup) it is written out
// next to the badge, so it also works on touch screens and with a keyboard.
export default function Badges({ badges, className, showHints = false }) {
  if (!badges || badges.length === 0) {
    return null;
  }

  const classes = ['badges', showHints && 'badges-with-hints', className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {badges.map((badge) => {
        const kind = KINDS[badge.kind];
        const Icon = kind?.icon;
        const label = (
          <span className="badge" title={showHints ? undefined : kind?.hint}>
            {Icon && <Icon size={13} strokeWidth={2} aria-hidden="true" />}
            {badge.label}
          </span>
        );

        if (!showHints || !kind) {
          return <Fragment key={badge.label}>{label}</Fragment>;
        }
        return (
          <span key={badge.label} className="badge-with-hint">
            {label}
            <span className="badge-hint">{kind.hint}</span>
          </span>
        );
      })}
    </span>
  );
}
