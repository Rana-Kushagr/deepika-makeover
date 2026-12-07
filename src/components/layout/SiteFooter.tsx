import { Link } from 'react-router-dom';
import { STUDIO_CONFIG } from '../../config/studio';
import {
  AtelierCameraIcon,
  AtelierInfoIcon,
  AtelierPhoneIcon,
  AtelierPinIcon,
} from '../icons/AtelierIcons';
import './SiteFooter.css';

export function SiteFooter() {
  return (
    <footer className="site-footer band-espresso surface-dark">
      <div className="container site-footer-grid">
        <div className="footer-brand-col">
          <p className="eyebrow eyebrow-on-dark">{STUDIO_CONFIG.city} · Makeup Atelier</p>
          <h2 className="footer-brand-heading">{STUDIO_CONFIG.brandName}</h2>
          <p className="footer-summary">
            Bridal HD, Airbrush, Sangeet, Party, and Editorial makeup artistry in{' '}
            {STUDIO_CONFIG.cityArea}. Built for realistic skin texture, warm Delhi light, and
            calm preparation.
          </p>

          <dl className="footer-contact-list">
            <div className="footer-contact-row">
              <dt>
                <AtelierPinIcon size={15} />
                <span>Base</span>
              </dt>
              <dd>{STUDIO_CONFIG.cityArea}</dd>
            </div>

            <div className="footer-contact-row">
              <dt>
                <AtelierPhoneIcon size={15} />
                <span>Phone / WhatsApp</span>
              </dt>
              <dd>
                {STUDIO_CONFIG.phoneHref && STUDIO_CONFIG.studioPhone ? (
                  <a href={STUDIO_CONFIG.phoneHref} className="footer-inline-link">
                    {STUDIO_CONFIG.studioPhone}
                  </a>
                ) : STUDIO_CONFIG.whatsappHref ? (
                  <a
                    href={STUDIO_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-inline-link"
                  >
                    Message via WhatsApp
                  </a>
                ) : (
                  <span className="footer-pending-note">
                    Direct studio number will be published soon — plan your look meanwhile.
                  </span>
                )}
              </dd>
            </div>

            <div className="footer-contact-row">
              <dt>
                <AtelierCameraIcon size={15} />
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

            {STUDIO_CONFIG.emailHref && STUDIO_CONFIG.studioEmail ? (
              <div className="footer-contact-row">
                <dt>
                  <AtelierInfoIcon size={15} />
                  <span>Email</span>
                </dt>
                <dd>
                  <a href={STUDIO_CONFIG.emailHref} className="footer-inline-link">
                    {STUDIO_CONFIG.studioEmail}
                  </a>
                </dd>
              </div>
            ) : null}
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
                Plan Your Look
              </Link>
            </li>
          </ul>
        </nav>

        <nav className="footer-nav-col" aria-label="Footer legal and compliance links">
          <h3 className="footer-col-title">Policies &amp; Compliance</h3>
          <ul className="footer-link-list">
            <li>
              <Link to="/privacy" className="footer-link">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="footer-link">
                Terms &amp; Booking Notice
              </Link>
            </li>
            <li>
              <Link to="/cookies" className="footer-link">
                Cookie &amp; Storage Policy
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className="footer-link">
                Accessibility Statement
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom-bar">
        <p className="footer-bottom-text">
          © {new Date().getFullYear()} {STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.city}. Zero
          advertising trackers or third-party analytics run on this site — see{' '}
          <Link to="/cookies" className="footer-inline-link">
            Cookie &amp; Storage Policy
          </Link>
          .
        </p>
      </div>
    </footer>
  );
}
