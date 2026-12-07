import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { useConsentPreference } from './hooks/useConsentPreference';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { BookingPage } from './pages/BookingPage';
import {
  AccessibilityPage,
  CookiesPage,
  PrivacyPage,
  TermsPage,
} from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  const consent = useConsentPreference();

  return (
    <>
      <ScrollToTop />
      <Layout
        consentChoice={consent.choice}
        isBannerOpen={consent.isBannerOpen}
        onAcceptConsent={consent.acceptPreferences}
        onRejectConsent={consent.rejectOptional}
        onReopenConsent={consent.reopenPreferences}
        onCloseConsent={consent.closeBannerWithoutChanging}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route
            path="/cookies"
            element={
              <CookiesPage
                choice={consent.choice}
                updatedAt={consent.updatedAt}
                onReopenPreferences={consent.reopenPreferences}
              />
            }
          />
          <Route path="/accessibility" element={<AccessibilityPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
}
