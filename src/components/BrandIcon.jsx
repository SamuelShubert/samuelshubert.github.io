// Renders a single-path brand logo in the current text colour.
// icon: { path, viewBox? }. Simple Icons logos (https://simpleicons.org) use the default 24x24 viewBox.
export default function BrandIcon({ icon, size = 18 }) {
  return (
    <svg
      className="brand-icon"
      width={size}
      height={size}
      viewBox={icon.viewBox ?? '0 0 24 24'}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  );
}
