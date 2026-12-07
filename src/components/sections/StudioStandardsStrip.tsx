import {
  AtelierBrushIcon,
  AtelierPinIcon,
  AtelierShieldIcon,
} from '../icons/AtelierIcons';
import './StudioStandardsStrip.css';

const STUDIO_STANDARDS = [
  {
    id: 'sanitized-brushes',
    label: 'Freshly Sanitized Brushes Per Client',
    Icon: AtelierBrushIcon,
  },
  {
    id: 'dermatologist-kits',
    label: 'Dermatologist-Tested Pro Kits',
    Icon: AtelierShieldIcon,
  },
  {
    id: 'delhi-travel',
    label: 'On-Venue Travel Across Delhi NCR',
    Icon: AtelierPinIcon,
  },
] as const;

export function StudioStandardsStrip() {
  return (
    <div className="standards-strip" aria-label="Studio standards">
      <ul className="container standards-list">
        {STUDIO_STANDARDS.map(({ id, label, Icon }) => (
          <li key={id} className="standards-item">
            <Icon size={18} className="standards-icon" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
