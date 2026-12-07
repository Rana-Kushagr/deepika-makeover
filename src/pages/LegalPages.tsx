import { Link } from 'react-router-dom';
import { STUDIO_CONFIG } from '../config/studio';
import type { ConsentChoice } from '../hooks/useConsentPreference';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './LegalPages.css';

export function PrivacyPage() {
  useDocumentMeta({
    title: 'Privacy Policy — Deepika Makeover',
    description:
      'Privacy and data handling notice for Deepika Makeover in Delhi. Zero advertising trackers and local-only brief composition.',
  });

  return (
    <article className="section-band">
      <div className="container legal-prose">
        <p className="eyebrow">Privacy &amp; Data Protection</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Effective for {STUDIO_CONFIG.brandName} ({STUDIO_CONFIG.city})</p>

        <section className="legal-section">
          <h2>1. Data collection on this website</h2>
          <p>
            This website operates as a client-side informational portfolio and booking brief
            composer for {STUDIO_CONFIG.brandName} in {STUDIO_CONFIG.city}. Information entered
            into the Booking Brief Builder (your name, event date, Delhi NCR locality, makeup
            discipline, and optional skin notes) stays inside your browser session and is only
            exported when you explicitly copy or download the text brief.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Zero third-party advertising trackers</h2>
          <p>
            We do not load third-party ad pixels, session-replay recorders, or cross-site tracking
            scripts. No analytics scripts fire in the background.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. Deletion and rights requests</h2>
          <p>
            Because no remote database stores form inputs on this site, you can clear any locally
            saved storage preference directly from your browser settings or via the Cookie &amp;
            Storage Policy page. Direct contact email or phone channels will be listed here once
            published by the studio owner.
          </p>
        </section>
      </div>
    </article>
  );
}

export function TermsPage() {
  useDocumentMeta({
    title: 'Terms & Booking Notice — Deepika Makeover',
    description:
      'Consultation brief terms, trial notes, and intellectual property statement for Deepika Makeover.',
  });

  return (
    <article className="section-band">
      <div className="container legal-prose">
        <p className="eyebrow">Terms &amp; Service Notice</p>
        <h1>Terms &amp; Booking Notice</h1>
        <p className="legal-updated">{STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.city}</p>

        <section className="legal-section">
          <h2>1. Informational brief vs. confirmed booking</h2>
          <p>
            Preparing a consultation brief on this site organizes your event details locally. It
            does not reserve a date, create a financial obligation, or guarantee availability until
            confirmed directly with {STUDIO_CONFIG.brandName}.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Skin sensitivities &amp; trials</h2>
          <p>
            Clients with known allergies, dermatological prescriptions, or sensitive eyes should
            disclose sensitivities in advance and consider a pre-event trial session so product
            compatibility can be checked beforehand.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. Content &amp; limitation notice</h2>
          <p>
            This website is provided on an &ldquo;as-is&rdquo; basis for service discovery and
            inquiry preparation. Original branding, editorial copy, and interactive visual designs
            belong to {STUDIO_CONFIG.brandName}.
          </p>
        </section>
      </div>
    </article>
  );
}

interface CookiesPageProps {
  readonly choice: ConsentChoice;
  readonly updatedAt: string | null;
  readonly onReopenPreferences: () => void;
}

export function CookiesPage({ choice, updatedAt, onReopenPreferences }: CookiesPageProps) {
  useDocumentMeta({
    title: 'Cookie & Storage Policy — Deepika Makeover',
    description:
      'Cookie and local storage transparency for Deepika Makeover, including live consent status controls.',
  });

  return (
    <article className="section-band">
      <div className="container legal-prose">
        <p className="eyebrow">Storage Transparency</p>
        <h1>Cookie &amp; Local Storage Policy</h1>

        <section className="legal-section">
          <h2>1. What is stored</h2>
          <p>
            {STUDIO_CONFIG.brandName} sets zero marketing or cross-site tracking cookies. When you
            respond to the storage banner, only your preference status (<code>accepted</code> or{' '}
            <code>rejected</code>) and timestamp are saved in browser local storage so the banner
            does not keep interrupting your reading.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Current status on this browser</h2>
          <p>
            Current preference: <strong>{choice}</strong>
            {updatedAt ? ` (recorded ${new Date(updatedAt).toLocaleString()})` : ''}.
          </p>
          <button type="button" className="btn btn-secondary" onClick={onReopenPreferences}>
            Update storage preference
          </button>
        </section>
      </div>
    </article>
  );
}

export function AccessibilityPage() {
  useDocumentMeta({
    title: 'Accessibility Statement — Deepika Makeover',
    description:
      'WCAG 2.2 AA accessibility commitment, keyboard controls, and feedback support for Deepika Makeover.',
  });

  return (
    <article className="section-band">
      <div className="container legal-prose">
        <p className="eyebrow">WCAG 2.2 Level AA Commitment</p>
        <h1>Accessibility Statement</h1>

        <section className="legal-section">
          <h2>1. Standards implemented</h2>
          <p>
            {STUDIO_CONFIG.brandName} is engineered against WCAG 2.2 Level AA criteria: semantic
            landmarks, logical heading hierarchy, explicit form labels and validation links, visible
            focus rings, minimum 4.5:1 body text contrast, keyboard-navigable tabs, and full{' '}
            <code>prefers-reduced-motion</code> support (including an alternative 2D architectural
            elevation view for the 3D stage).
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Reporting accessibility barriers</h2>
          <p>
            If any control or section is difficult to operate with assistive technology or keyboard
            navigation, direct studio contact channels will appear in the footer as soon as
            published. Meanwhile you can review all services cleanly on the{' '}
            <Link to="/services" className="inline-prose-link">
              Makeup Services Directory
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
