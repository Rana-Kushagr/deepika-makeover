import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ConsentBanner } from '../consent/ConsentBanner';
import type { ConsentChoice } from '../../hooks/useConsentPreference';

interface LayoutProps {
  readonly children: ReactNode;
  readonly consentChoice: ConsentChoice;
  readonly isBannerOpen: boolean;
  readonly onAcceptConsent: () => void;
  readonly onRejectConsent: () => void;
  readonly onReopenConsent: () => void;
  readonly onCloseConsent: () => void;
}

export function Layout({
  children,
  consentChoice,
  isBannerOpen,
  onAcceptConsent,
  onRejectConsent,
  onReopenConsent,
  onCloseConsent,
}: LayoutProps) {
  return (
    <div className="app-shell">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter onOpenStoragePreferences={onReopenConsent} />
      <ConsentBanner
        isOpen={isBannerOpen}
        currentChoice={consentChoice}
        onAccept={onAcceptConsent}
        onReject={onRejectConsent}
        onClose={onCloseConsent}
      />
    </div>
  );
}
