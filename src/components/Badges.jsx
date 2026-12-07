import { Keyboard, Sparkles } from 'lucide-react';

// Icon and hover text for each kind of badge. The label itself comes from the JSON.
const KINDS = {
  'pre-ai': { icon: Keyboard, title: 'Written by hand, before AI coding tools were around' },
  ai: { icon: Sparkles, title: 'Built with help from AI coding tools' },
};

// Small labels such as "Hand-coded, pre-AI" or "Built with AI".
export default function Badges({ badges, className }) {
  if (!badges || badges.length === 0) {
    return null;
  }

  return (
    <span className={className ? `badges ${className}` : 'badges'}>
      {badges.map((badge) => {
        const kind = KINDS[badge.kind];
        const Icon = kind?.icon;
        return (
          <span key={badge.label} className={`badge badge-${badge.kind}`} title={kind?.title}>
            {Icon && <Icon size={13} strokeWidth={2} aria-hidden="true" />}
            {badge.label}
          </span>
        );
      })}
    </span>
  );
}
