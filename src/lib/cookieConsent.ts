export const COOKIE_CONSENT_STORAGE_KEY = 'komero_ch_cookie_consent_v1';
/** 6 months in milliseconds (180 days) */
export const COOKIE_CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;
export const GTM_SCRIPT_ID = 'komero-gtm-script';
export const DEFAULT_GTM_CONTAINER_ID = 'GTM-NH87K4J4';

export interface CookieConsentChoice {
  analytics: boolean;
  marketing: boolean;
}

export interface StoredCookieConsent extends CookieConsentChoice {
  version: 1;
  updatedAt: string;
  expiresAt: number;
}

export interface GtmConsentState {
  analytics_storage: 'granted' | 'denied';
  ad_storage: 'granted' | 'denied';
  ad_user_data: 'granted' | 'denied';
  ad_personalization: 'granted' | 'denied';
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

type ConsentRuntimeWindow = Window & {
  dataLayer?: Array<Record<string, unknown> | readonly unknown[] | IArguments>;
  gtag?: (...args: unknown[]) => void;
  __komeroAnalyticsConsent?: boolean;
  __komeroGtmLoaded?: boolean;
  __komeroConsentDefaultPushed?: boolean;
  komeroVisiteInterne?: boolean;
};

let activeConsentState: CookieConsentChoice = {
  analytics: false,
  marketing: false,
};

function getDefaultLocalStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

export function resetCookieConsentStateForTests(): void {
  activeConsentState = { analytics: false, marketing: false };
}

export function getActiveCookieConsent(): CookieConsentChoice {
  return { ...activeConsentState };
}

export function setActiveCookieConsent(choice: CookieConsentChoice): void {
  activeConsentState = {
    analytics: Boolean(choice.analytics),
    marketing: Boolean(choice.marketing),
  };
  if (typeof window !== 'undefined') {
    (window as ConsentRuntimeWindow).__komeroAnalyticsConsent = activeConsentState.analytics;
  }
}

export function buildGtmConsentState(choice: CookieConsentChoice): GtmConsentState {
  return {
    analytics_storage: choice.analytics ? 'granted' : 'denied',
    ad_storage: choice.marketing ? 'granted' : 'denied',
    ad_user_data: choice.marketing ? 'granted' : 'denied',
    ad_personalization: choice.marketing ? 'granted' : 'denied',
  };
}

export function hasAnyNonEssentialConsent(choice: CookieConsentChoice): boolean {
  return Boolean(choice.analytics || choice.marketing);
}

/**
 * Reads the persisted 6-month cookie consent decision from localStorage.
 * Returns null if no decision was stored, if the entry is malformed, or if expired.
 */
export function readStoredCookieConsent(
  storage?: StorageLike | null,
  nowMs: number = Date.now()
): StoredCookieConsent | null {
  const targetStorage = storage !== undefined ? storage : getDefaultLocalStorage();
  if (!targetStorage) return null;

  try {
    const raw = targetStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredCookieConsent>;
    if (
      parsed.version !== 1 ||
      typeof parsed.analytics !== 'boolean' ||
      typeof parsed.marketing !== 'boolean' ||
      typeof parsed.expiresAt !== 'number' ||
      typeof parsed.updatedAt !== 'string'
    ) {
      targetStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
      return null;
    }

    if (parsed.expiresAt <= nowMs) {
      targetStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
      return null;
    }

    return {
      version: 1,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      updatedAt: parsed.updatedAt,
      expiresAt: parsed.expiresAt,
    };
  } catch {
    return null;
  }
}

/**
 * Saves the visitor's consent choice for 6 months (180 days).
 */
export function saveCookieConsent(
  choice: CookieConsentChoice,
  storage?: StorageLike | null,
  nowMs: number = Date.now()
): StoredCookieConsent {
  const record: StoredCookieConsent = {
    version: 1,
    analytics: Boolean(choice.analytics),
    marketing: Boolean(choice.marketing),
    updatedAt: new Date(nowMs).toISOString(),
    expiresAt: nowMs + COOKIE_CONSENT_MAX_AGE_MS,
  };

  const targetStorage = storage !== undefined ? storage : getDefaultLocalStorage();
  if (targetStorage) {
    try {
      targetStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  return record;
}

/**
 * Returns candidate domain attributes to reliably expire Google Analytics cookies
 * whether set on host-only, current domain, or parent apex domain (e.g. .komero.ch).
 */
export function getCookieRemovalDomains(hostname: string): Array<string | undefined> {
  const domains: Array<string | undefined> = [undefined];
  const cleanHost = hostname.trim().toLowerCase();
  if (!cleanHost || cleanHost === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(cleanHost)) {
    return domains;
  }

  domains.push(cleanHost, `.${cleanHost}`);
  const parts = cleanHost.split('.');
  if (parts.length > 2) {
    const apex = parts.slice(-2).join('.');
    domains.push(apex, `.${apex}`);
  }
  return Array.from(new Set(domains));
}

/**
 * Deletes Google Analytics cookies (_ga, _ga_*, _gid, _gat*) when analytics consent
 * is refused or withdrawn.
 */
export function clearGoogleAnalyticsCookies(
  doc?: Pick<Document, 'cookie'>,
  hostname?: string
): string[] {
  const targetDoc = doc ?? (typeof document !== 'undefined' ? document : undefined);
  if (!targetDoc) return [];

  const rawCookies = targetDoc.cookie || '';
  const cookieNames = rawCookies
    .split(';')
    .map((entry) => entry.trim().split('=')[0]?.trim())
    .filter((name): name is string => Boolean(name));

  const targetNames = Array.from(
    new Set(
      cookieNames.filter(
        (name) =>
          name === '_ga' ||
          name.startsWith('_ga_') ||
          name === '_gid' ||
          name === '_gat' ||
          name.startsWith('_gat_')
      )
    )
  );

  // Always include base _ga defensively in case of domain scoping
  const namesToExpire = targetNames.length > 0 ? targetNames : ['_ga'];
  const host =
    hostname ?? (typeof window !== 'undefined' ? window.location.hostname : '');
  const domains = getCookieRemovalDomains(host);

  for (const name of namesToExpire) {
    for (const domain of domains) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      targetDoc.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0; path=/${domainAttr}; SameSite=Lax`;
    }
  }

  return targetNames;
}

function ensureGtagAndDefaultConsent(win: ConsentRuntimeWindow): void {
  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag !== 'function') {
    win.gtag = function gtag(...args: unknown[]) {
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push(args);
    };
  }
  if (!win.__komeroConsentDefaultPushed) {
    win.__komeroConsentDefaultPushed = true;
    win.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
}

export function loadGtmScript(
  containerId: string = DEFAULT_GTM_CONTAINER_ID,
  doc?: Document,
  win?: ConsentRuntimeWindow
): boolean {
  const targetWin = win ?? (typeof window !== 'undefined' ? (window as ConsentRuntimeWindow) : undefined);
  const targetDoc = doc ?? (typeof document !== 'undefined' ? document : undefined);
  if (!targetWin || !targetDoc) return false;
  // Appareils de l'équipe Komero (voir index.html) : jamais comptés dans les statistiques.
  if (targetWin.komeroVisiteInterne) return false;

  if (targetWin.__komeroGtmLoaded || targetDoc.getElementById(GTM_SCRIPT_ID)) {
    targetWin.__komeroGtmLoaded = true;
    return false;
  }

  targetWin.dataLayer = targetWin.dataLayer || [];
  targetWin.dataLayer.push({
    'gtm.start': Date.now(),
    event: 'gtm.js',
  });

  const script = targetDoc.createElement('script');
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
  targetDoc.head.appendChild(script);
  targetWin.__komeroGtmLoaded = true;
  return true;
}

/**
 * Applies the visitor's cookie consent choice:
 * - Never loads GTM while both analytics and marketing are denied.
 * - On acceptance, sets Consent Mode v2 default + update and loads GTM once.
 * - On refusal or withdrawal of analytics, updates Consent Mode v2 (if GTM was loaded)
 *   and deletes any _ga / _ga_* / _gid / _gat cookies.
 */
export function applyCookieConsent(
  choice: CookieConsentChoice,
  options?: {
    containerId?: string;
    win?: ConsentRuntimeWindow;
    doc?: Document;
  }
): GtmConsentState {
  setActiveCookieConsent(choice);
  const consentState = buildGtmConsentState(choice);
  const targetWin =
    options?.win ?? (typeof window !== 'undefined' ? (window as ConsentRuntimeWindow) : undefined);
  const targetDoc = options?.doc ?? (typeof document !== 'undefined' ? document : undefined);

  if (hasAnyNonEssentialConsent(choice)) {
    if (targetWin) {
      ensureGtagAndDefaultConsent(targetWin);
      targetWin.gtag?.('consent', 'update', consentState);
      loadGtmScript(options?.containerId ?? DEFAULT_GTM_CONTAINER_ID, targetDoc, targetWin);
    }
    if (!choice.analytics) {
      clearGoogleAnalyticsCookies(targetDoc, targetWin?.location?.hostname);
    }
  } else {
    if (targetWin && (targetWin.__komeroGtmLoaded || targetWin.__komeroConsentDefaultPushed)) {
      targetWin.gtag?.('consent', 'update', consentState);
    }
    clearGoogleAnalyticsCookies(targetDoc, targetWin?.location?.hostname);
  }

  return consentState;
}
