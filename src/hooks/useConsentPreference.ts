import { useCallback, useState } from 'react';

export type ConsentChoice = 'undecided' | 'accepted' | 'rejected';

interface StoredConsent {
  readonly status: Exclude<ConsentChoice, 'undecided'>;
  readonly updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'deepika_makeover_storage_consent_v1';

function readInitialConsent(): { choice: ConsentChoice; updatedAt: string | null } {
  if (typeof window === 'undefined') {
    return { choice: 'undecided', updatedAt: null };
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) {
      return { choice: 'undecided', updatedAt: null };
    }
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (parsed.status === 'accepted' || parsed.status === 'rejected') {
      return {
        choice: parsed.status,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      };
    }
  } catch {
    return { choice: 'undecided', updatedAt: null };
  }
  return { choice: 'undecided', updatedAt: null };
}

export function useConsentPreference() {
  const [state, setState] = useState(readInitialConsent);
  const [isBannerOpen, setIsBannerOpen] = useState<boolean>(
    () => readInitialConsent().choice === 'undecided',
  );

  const saveConsent = useCallback((nextStatus: Exclude<ConsentChoice, 'undecided'>) => {
    const timestamp = new Date().toISOString();
    try {
      const payload: StoredConsent = { status: nextStatus, updatedAt: timestamp };
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Storage unavailable (e.g. private browsing restrictions); keep in-memory state.
    }
    setState({ choice: nextStatus, updatedAt: timestamp });
    setIsBannerOpen(false);
  }, []);

  const reopenPreferences = useCallback(() => {
    setIsBannerOpen(true);
  }, []);

  const closeBannerWithoutChanging = useCallback(() => {
    if (state.choice !== 'undecided') {
      setIsBannerOpen(false);
    }
  }, [state.choice]);

  return {
    choice: state.choice,
    updatedAt: state.updatedAt,
    isBannerOpen,
    acceptPreferences: () => saveConsent('accepted'),
    rejectOptional: () => saveConsent('rejected'),
    reopenPreferences,
    closeBannerWithoutChanging,
  };
}
