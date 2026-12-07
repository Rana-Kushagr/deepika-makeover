import { Link } from 'react-router-dom';
import { MapPin, Phone, Camera, SlidersHorizontal } from 'lucide-react';
import { STUDIO_CONFIG } from '../../config/studio';
import './SiteFooter.css';

interface SiteFooterProps {
  readonly onOpenStoragePreferences: () => void;
}

export function SiteFooter({ onOpenStoragePreferences }: SiteFooterProps) {
  return (
    <footer className="site-footer band-espresso surface-dark">
      <div className="container site-footer-grid">
        <div className="footer-brand-col">
          <p className="eyebrow eyebrow-on-dark">{STUDIO_CONFIG.city} · Makeup Atelier</p>
          <h2 className="footer-brand-heading">{STUDIO_CONFIG.brandName}</h2>
          <p className="footer-summary">
            Bridal HD, Airbrush, Sangeet, Party, and Editorial makeup artistry in{' '}
            {STUDIO_CONFIG.serviceArea}. Built for realistic skin texture, warm Delhi light, and
            calm preparation.
          </p>

          <dl className="footer-contact-list">
            <div className="footer-contact-row">
              <dt>
                <MapPin size={15} aria-hidden="true" />
                <span>Base</span>
              </dt>
              <dd>{STUDIO_CONFIG.serviceArea}</dd>
            </div>

            <div className="footer-contact-row">
              <dt>
                <Phone size={15} aria-hidden="true" />
                <span>Phone / WhatsApp</span>
              </dt>
              <dd>
                {STUDIO_CONFIG.phoneHref && STUDIO_CONFIG.phoneDisplay ? (
                  <a href={STUDIO_CONFIG.phoneHref} className="footer-inline-link">
                    {STUDIO_CONFIG.phoneDisplay}
                  </a>
                ) : (
                  <span className="footer-pending-note">
                    Direct studio number will be published soon — prepare a booking brief meanwhile.
                  </span>
                )}
              </dd>
            </div>

            <div className="footer-contact-row">
              <dt>
                <Camera size={15} aria-hidden="true" />
                <span>Instagram</span>
              </dt>
              <dd>
                {STUDIO_CONFIG.instagramHref && STUDIO_CONFIG.instagramHandle ? (
                  <a
                    href={STUDIO_CONFIG.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-inline-link"
                  >
                    {STUDIO_CONFIG.instagramHandle}
                  </a>
                ) : (
                  <span className="footer-pending-note">Studio Instagram handle pending update.</span>
                )}
              </dd>
            </div>
          </dl>
        </div>

        <nav className="footer-nav-col" aria-label="Footer atelier links">
          <h3 className="footer-col-title">Atelier</h3>
          <ul className="footer-link-list">
            <li>
              <Link to="/" className="footer-link">
                Atelier Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="footer-link">
                Makeup Services Directory
              </Link>
            </li>
            <li>
              <Link to="/booking" className="footer-link">
                Booking Brief Builder
              </Link>
            </li>
          </ul>
        </nav>

        <nav className="footer-nav-col" aria-label="Footer legal and compliance links">
          <h3 className="footer-col-title">Policies & Compliance</h3>
          <ul className="footer-link-list">
            <li>
              <Link to="/privacy" className="footer-link">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="footer-link">
                Terms & Booking Notice
              </Link>
            </li>
            <li>
              <Link to="/cookies" className="footer-link">
                Cookie & Storage Policy
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className="footer-link">
                Accessibility Statement
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="footer-pref-btn"
                onClick={onOpenStoragePreferences}
              >
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span>Manage Storage Preferences</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom-bar">
        <p className="footer-bottom-text">
          © {new Date().getFullYear()} {STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.city}. Zero
          third-party tracking pixels active.
        </p>
      </div>
    </footer>
  );
}
