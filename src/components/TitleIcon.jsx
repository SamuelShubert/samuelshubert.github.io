import { Crown, FileText } from 'lucide-react';

// Small icon in front of a tile or popup title, picked by the item's "icon" field in the JSON.
const ICONS = {
  crown: Crown, // milestones, like my first app
  document: FileText, // degrees and certificates
};

export default function TitleIcon({ name, size }) {
  const Icon = ICONS[name];
  if (!Icon) {
    return null;
  }
  return <Icon className="title-icon" size={size} strokeWidth={1.8} aria-hidden="true" />;
}
