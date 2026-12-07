import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { ConsentChoice } from '../../hooks/useConsentPreference';
import './ConsentBanner.css';

interface ConsentBannerProps {
  readonly isOpen: boolean;
  readonly currentChoice: ConsentChoice;
  readonly onAccept: () => void;
  readonly onReject: () => void;
  readonly onClose: () => void;
}

export function ConsentBanner({
  isOpen,
  currentChoice,
  onAccept,
  onReject,
  onClose,
}: ConsentBannerProps) {
  useEffect(() => {
    if (!isOpen || currentChoice === 'undecided') {
      return undefined;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, currentChoice, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <aside
      className="consent-banner"
      aria-label="Storage and privacy consent"
      role="region"
    >
      <div className="container consent-banner-inner">
        <p className="consent-body">
          <strong>Privacy notice:</strong> Zero ad trackers or analytics scripts run here. Save
          preference in local storage?{' '}
          <Link to="/cookies" className="consent-link">
            Cookie &amp; Storage Policy
          </Link>
        </p>

        <div className="consent-actions">
          <button type="button" className="btn btn-secondary consent-btn" onClick={onReject}>
            Reject All
          </button>
          <button type="button" className="btn btn-primary consent-btn" onClick={onAccept}>
            Accept Preferences
          </button>
        </div>
      </div>
    </aside>
  );
}
