// Small labels such as "Before AI coding" or "Built with AI".
export default function Badges({ badges, className }) {
  if (!badges || badges.length === 0) {
    return null;
  }

  return (
    <span className={className ? `badges ${className}` : 'badges'}>
      {badges.map((badge) => (
        <span key={badge.label} className={`badge badge-${badge.kind}`}>
          {badge.label}
        </span>
      ))}
    </span>
  );
}
