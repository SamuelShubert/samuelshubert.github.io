import { Keyboard, Sparkles } from 'lucide-react';

// Icon and optional long label for each kind of badge. The short label comes from the JSON.
const KINDS = {
  'pre-ai': { icon: Keyboard },
  ai: { icon: Sparkles, longLabel: 'Built with help from AI coding tools' },
};

// Small labels such as "Hand-coded, pre-AI" or "Built with AI".
// Tiles show the short label, with the long one as a hover tooltip.
// With longLabels (the popup) the badge shows the long label instead, so it also works on touch screens.
export default function Badges({ badges, className, longLabels = false }) {
  if (!badges || badges.length === 0) {
    return null;
  }

  return (
    <span className={className ? `badges ${className}` : 'badges'}>
      {badges.map((badge) => {
        const kind = KINDS[badge.kind];
        const Icon = kind?.icon;
        const longLabel = kind?.longLabel;
        return (
          <span key={badge.label} className="badge" title={longLabels ? undefined : longLabel}>
            {Icon && <Icon size={13} strokeWidth={2} aria-hidden="true" />}
            {longLabels && longLabel ? longLabel : badge.label}
          </span>
        );
      })}
    </span>
  );
}
