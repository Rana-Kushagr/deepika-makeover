import { useState } from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_CONFIG } from '../config/studio';
import { clearPrepPlannerStorage, loadPrepPlannerState } from '../lib/prepPlanner';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './LegalPages.css';

export function PrivacyPage() {
  useDocumentMeta({
    title: 'Privacy Policy — Deepika Makeover',
    description:
      'Privacy and data handling notice for Deepika Makeover in Delhi. Zero advertising trackers and local-only look plan composition.',
  });

  return (
    <article className="section-band">
      <div className="container legal-prose">
        <p className="eyebrow">Privacy &amp; Data Protection</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">
          Effective for {STUDIO_CONFIG.brandName} ({STUDIO_CONFIG.city})
        </p>

        <section className="legal-section">
          <h2>1. Data collection on this website</h2>
          <p>
            This website operates as a client-side informational portfolio, prep planner, and look
            plan composer for {STUDIO_CONFIG.brandName} in {STUDIO_CONFIG.city}. Information
            entered into the Plan Your Look form stays inside your browser session and is only
            exported when you copy or download the message yourself.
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
            saved Prep Planner checklist directly from the Cookie &amp; Storage Policy page or your
            browser settings. Coverage serves {STUDIO_CONFIG.cityArea}.{' '}
            {STUDIO_CONFIG.emailHref && STUDIO_CONFIG.studioEmail ? (
              <>
                For inquiries write to{' '}
                <a href={STUDIO_CONFIG.emailHref} className="inline-prose-link">
                  {STUDIO_CONFIG.studioEmail}
                </a>
                .
              </>
            ) : (
              'Direct contact details will be published here once added by the studio owner.'
            )}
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
      'Consultation plan terms, trial notes, and intellectual property statement for Deepika Makeover.',
  });

  return (
    <article className="section-band">
      <div className="container legal-prose">
        <p className="eyebrow">Terms &amp; Service Notice</p>
        <h1>Terms &amp; Booking Notice</h1>
        <p className="legal-updated">
          {STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.city}
        </p>

        <section className="legal-section">
          <h2>1. Look plan vs. confirmed booking</h2>
          <p>
            Preparing a consultation message on this site organizes your event details and estimated
            chair time locally. It does not reserve a date, create a financial obligation, or
            guarantee availability until confirmed directly with {STUDIO_CONFIG.brandName}.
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
            inquiry preparation. Original branding, editorial copy, and interactive designs belong
            to {STUDIO_CONFIG.brandName}.
          </p>
        </section>
      </div>
    </article>
  );
}

export function CookiesPage() {
  useDocumentMeta({
    title: 'Cookie & Storage Policy — Deepika Makeover',
    description:
      'Cookie and browser local storage disclosure for Deepika Makeover, with direct control to clear Prep Planner data.',
  });

  const [savedPrepState, setSavedPrepState] = useState(loadPrepPlannerState);
  const [wasCleared, setWasCleared] = useState(false);

  const hasSavedPrepData =
    Boolean(savedPrepState.eventDate) || savedPrepState.completedIds.length > 0;

  const handleClearPrepData = () => {
    clearPrepPlannerStorage();
    setSavedPrepState({ eventDate: '', completedIds: [] });
    setWasCleared(true);
  };

  return (
    <article className="section-band">
      <div className="container legal-prose">
        <p className="eyebrow">Storage Transparency</p>
        <h1>Cookie &amp; Local Storage Policy</h1>

        <section className="legal-section">
          <h2>1. Zero cookies or tracking scripts</h2>
          <p>
            {STUDIO_CONFIG.brandName} sets zero HTTP cookies, zero advertising pixels, and zero
            third-party analytics scripts.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Optional on-device Prep Planner storage</h2>
          <p>
            Only when you enter an event date or check steps in the Pre-Event Skin &amp; Hair Prep
            Planner is that schedule saved locally in your browser&apos;s{' '}
            <code>localStorage</code> so your checklist remains intact on refresh. Nothing leaves
            your device.
          </p>
          <p>
            Current Prep Planner storage:{' '}
            <strong>
              {hasSavedPrepData
                ? `${savedPrepState.completedIds.length} step(s) checked${
                    savedPrepState.eventDate ? ` for ${savedPrepState.eventDate}` : ''
                  }`
                : 'No saved Prep Planner data on this browser'}
            </strong>
            .
          </p>
          <div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearPrepData}
              disabled={!hasSavedPrepData}
            >
              Clear saved Prep Planner data
            </button>
          </div>
          {wasCleared ? (
            <p role="status" style={{ color: 'var(--color-success)', fontWeight: 600 }}>
              Local Prep Planner storage cleared.
            </p>
          ) : null}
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
            focus rings, minimum 4.5:1 body text contrast, keyboard-navigable tabs, 44px+ touch
            controls, and full <code>prefers-reduced-motion</code> support.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Reporting accessibility barriers</h2>
          <p>
            {STUDIO_CONFIG.emailHref && STUDIO_CONFIG.studioEmail ? (
              <>
                If any control or section is difficult to operate with assistive technology or
                keyboard navigation, write to{' '}
                <a href={STUDIO_CONFIG.emailHref} className="inline-prose-link">
                  {STUDIO_CONFIG.studioEmail}
                </a>{' '}
                or browse services cleanly on the{' '}
              </>
            ) : (
              <>
                If any control or section is difficult to operate with assistive technology or
                keyboard navigation, direct studio contact channels will appear in the footer as soon
                as published. Meanwhile you can review all services cleanly on the{' '}
              </>
            )}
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
