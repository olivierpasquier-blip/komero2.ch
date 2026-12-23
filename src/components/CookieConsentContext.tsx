import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  applyCookieConsent,
  readStoredCookieConsent,
  saveCookieConsent,
  setActiveCookieConsent,
  type CookieConsentChoice,
  type StoredCookieConsent,
} from '../lib/cookieConsent';

interface CookieConsentContextValue {
  consent: StoredCookieConsent | null;
  analyticsGranted: boolean;
  marketingGranted: boolean;
  isBannerVisible: boolean;
  isCustomizeOpen: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  saveCustomPreferences: (choice: CookieConsentChoice) => void;
  openCustomize: () => void;
  openCookieManager: () => void;
  closeCookieManager: () => void;
}

const DEFAULT_CONTEXT: CookieConsentContextValue = {
  consent: null,
  analyticsGranted: false,
  marketingGranted: false,
  isBannerVisible: false,
  isCustomizeOpen: false,
  acceptAll: () => {},
  rejectAll: () => {},
  saveCustomPreferences: () => {},
  openCustomize: () => {},
  openCookieManager: () => {},
  closeCookieManager: () => {},
};

const CookieConsentContext = createContext<CookieConsentContextValue>(DEFAULT_CONTEXT);

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<StoredCookieConsent | null>(null);
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  useEffect(() => {
    const stored = readStoredCookieConsent();
    if (stored) {
      setConsent(stored);
      applyCookieConsent({ analytics: stored.analytics, marketing: stored.marketing });
      setIsBannerVisible(false);
    } else {
      setActiveCookieConsent({ analytics: false, marketing: false });
      setIsBannerVisible(true);
    }
  }, []);

  const commitChoice = useCallback((choice: CookieConsentChoice) => {
    const saved = saveCookieConsent(choice);
    setConsent(saved);
    applyCookieConsent(choice);
    setIsBannerVisible(false);
    setIsCustomizeOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    commitChoice({ analytics: true, marketing: true });
  }, [commitChoice]);

  const rejectAll = useCallback(() => {
    commitChoice({ analytics: false, marketing: false });
  }, [commitChoice]);

  const saveCustomPreferences = useCallback(
    (choice: CookieConsentChoice) => {
      commitChoice(choice);
    },
    [commitChoice]
  );

  const openCustomize = useCallback(() => {
    setIsBannerVisible(true);
    setIsCustomizeOpen(true);
  }, []);

  const openCookieManager = useCallback(() => {
    setIsBannerVisible(true);
    setIsCustomizeOpen(true);
  }, []);

  const closeCookieManager = useCallback(() => {
    // Allow closing without changing existing choice only if a choice already exists
    if (consent) {
      setIsBannerVisible(false);
      setIsCustomizeOpen(false);
    }
  }, [consent]);

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        analyticsGranted: Boolean(consent?.analytics),
        marketingGranted: Boolean(consent?.marketing),
        isBannerVisible,
        isCustomizeOpen,
        acceptAll,
        rejectAll,
        saveCustomPreferences,
        openCustomize,
        openCookieManager,
        closeCookieManager,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent(): CookieConsentContextValue {
  return useContext(CookieConsentContext);
}
