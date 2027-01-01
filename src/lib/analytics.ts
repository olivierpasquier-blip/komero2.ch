import {
  DEFAULT_GTM_CONTAINER_ID,
  getActiveCookieConsent,
} from './cookieConsent';

export const GTM_CONTAINER_ID = DEFAULT_GTM_CONTAINER_ID;
export const UTM_STORAGE_KEY = 'komero_ch_utm_v1';

export const UTM_PARAM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
] as const;

export type UtmParamKey = (typeof UTM_PARAM_KEYS)[number];
export type UtmParams = Partial<Record<UtmParamKey, string>>;

export type LeadFormName = 'lancement_suisse_30j' | 'radar_suisse' | 'contact_suisse';

export interface SessionStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export type DataLayerPageViewEvent = {
  event: 'page_view';
  page_path: string;
  page_title: string;
  page_location: string;
};

export type DataLayerEntry =
  | DataLayerPageViewEvent
  | Record<string, unknown>
  | readonly unknown[]
  | IArguments;

declare global {
  interface Window {
    dataLayer?: DataLayerEntry[];
    gtag?: (...args: unknown[]) => void;
    __komeroAnalyticsConsent?: boolean;
  }
}

let lastTrackedPathKey: string | null = null;
let memoryUtmParams: UtmParams = {};

function getDefaultSessionStorage(): SessionStorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * Resets internal deduplication and UTM memory state (useful for unit tests).
 */
export function resetAnalyticsTrackerForTests(): void {
  lastTrackedPathKey = null;
  memoryUtmParams = {};
}

/**
 * Checks whether analytics storage consent has been explicitly granted.
 * Strictly returns FALSE until the visitor explicitly accepts audience measurement
 * (via the cookie banner / Consent Mode v2 `analytics_storage: 'granted'`).
 */
export function hasAnalyticsConsent(targetDataLayer?: DataLayerEntry[]): boolean {
  const layer = targetDataLayer ?? (typeof window !== 'undefined' ? window.dataLayer : undefined);
  let consentState: 'granted' | 'denied' | null = null;

  if (Array.isArray(layer)) {
    for (const entry of layer) {
      if (!entry) continue;

      if (Array.isArray(entry) || (typeof entry === 'object' && 'length' in entry)) {
        const tuple = Array.from(entry as ArrayLike<unknown>);
        if (tuple[0] === 'consent' && (tuple[1] === 'default' || tuple[1] === 'update')) {
          const config = tuple[2];
          if (config && typeof config === 'object' && 'analytics_storage' in config) {
            const val = (config as Record<string, unknown>).analytics_storage;
            if (val === 'granted' || val === 'denied') {
              consentState = val;
            }
          }
        }
        continue;
      }

      if (typeof entry === 'object' && 'analytics_storage' in entry) {
        const val = (entry as Record<string, unknown>).analytics_storage;
        if (val === 'granted' || val === 'denied') {
          consentState = val;
        }
      }
    }
  }

  if (consentState !== null) {
    return consentState === 'granted';
  }

  if (typeof window !== 'undefined' && typeof window.__komeroAnalyticsConsent === 'boolean') {
    return window.__komeroAnalyticsConsent;
  }

  return getActiveCookieConsent().analytics === true;
}

/**
 * Removes any non-campaign query parameters from a URL before sending to analytics
 * so personal data can never leak via URL parameters.
 */
export function sanitizeAnalyticsLocation(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const allowed = new URLSearchParams();
    for (const key of UTM_PARAM_KEYS) {
      const val = parsed.searchParams.get(key)?.trim();
      if (val) {
        allowed.set(key, val);
      }
    }
    const cleanQuery = allowed.toString();
    return `${parsed.origin}${parsed.pathname}${cleanQuery ? `?${cleanQuery}` : ''}`;
  } catch {
    return rawUrl.split('?')[0].split('#')[0];
  }
}

/**
 * Extracts utm_source, utm_medium, utm_campaign, utm_content from a URL search string
 * and persists them across SPA navigation in sessionStorage (with in-memory fallback).
 */
export function captureUtmParams(
  search?: string,
  storage?: SessionStorageLike | null
): UtmParams {
  const rawSearch =
    search !== undefined
      ? search
      : typeof window !== 'undefined'
        ? window.location.search
        : '';

  const existing = getStoredUtmParams(storage);
  const next: UtmParams = { ...existing };

  if (rawSearch) {
    const params = new URLSearchParams(rawSearch.startsWith('?') ? rawSearch : `?${rawSearch}`);
    for (const key of UTM_PARAM_KEYS) {
      const value = params.get(key)?.trim();
      if (value) {
        next[key] = value;
      }
    }
  }

  memoryUtmParams = next;

  const targetStorage = storage !== undefined ? storage : getDefaultSessionStorage();
  if (targetStorage && Object.keys(next).length > 0) {
    try {
      targetStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  return next;
}

/**
 * Reads persisted UTM parameters from sessionStorage (or in-memory cache).
 */
export function getStoredUtmParams(storage?: SessionStorageLike | null): UtmParams {
  const targetStorage = storage !== undefined ? storage : getDefaultSessionStorage();
  if (targetStorage) {
    try {
      const raw = targetStorage.getItem(UTM_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        const clean: UtmParams = {};
        for (const key of UTM_PARAM_KEYS) {
          const val = parsed[key];
          if (typeof val === 'string' && val.trim()) {
            clean[key] = val.trim();
          }
        }
        memoryUtmParams = { ...memoryUtmParams, ...clean };
        return clean;
      }
    } catch {
      // Fall back to in-memory copy
    }
  }

  return { ...memoryUtmParams };
}

function pushGa4Event(
  eventName: string,
  params: Record<string, unknown>,
  targetDataLayer?: DataLayerEntry[]
): Record<string, unknown> | null {
  if (!hasAnalyticsConsent(targetDataLayer)) {
    return null;
  }

  const payload: Record<string, unknown> = {
    event: eventName,
    ...params,
  };

  if (targetDataLayer) {
    targetDataLayer.push(payload);
    return payload;
  }

  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  return payload;
}

/**
 * Pushes a SPA `page_view` event into `window.dataLayer` only when analytics consent
 * has been granted, without leaking personal query parameters.
 */
export function trackPageView(
  params: {
    pagePath: string;
    pageTitle: string;
    pageLocation: string;
  },
  targetDataLayer?: DataLayerEntry[]
): DataLayerPageViewEvent | null {
  if (!hasAnalyticsConsent(targetDataLayer)) {
    return null;
  }

  const dedupeKey = `${params.pagePath}|${params.pageTitle}`;
  if (lastTrackedPathKey === dedupeKey) {
    return null;
  }
  lastTrackedPathKey = dedupeKey;

  const eventPayload: DataLayerPageViewEvent = {
    event: 'page_view',
    page_path: params.pagePath,
    page_title: params.pageTitle,
    page_location: sanitizeAnalyticsLocation(params.pageLocation),
  };

  if (targetDataLayer) {
    targetDataLayer.push(eventPayload);
    return eventPayload;
  }

  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(eventPayload);
  }

  return eventPayload;
}

/** Premier geste dans la démonstration. */
export function trackDemo(): Record<string, unknown> | null {
  return pushGa4Event('essai_demo', {});
}

/**
 * Fires GA4 `reserver_place` event when clicking a 30-day free trial link,
 * strictly after analytics consent has been granted.
 */
export function trackReserveSpotClick(
  ctaLocation: string,
  options?: {
    targetDataLayer?: DataLayerEntry[];
    storage?: SessionStorageLike | null;
  }
): Record<string, unknown> | null {
  const utms = getStoredUtmParams(options?.storage);
  return pushGa4Event(
    'reserver_place',
    {
      cta_location: ctaLocation,
      ...utms,
    },
    options?.targetDataLayer
  );
}

/** Clic vers le formulaire du bilan Google gratuit. */
export function trackReportClick(ctaLocation: string): Record<string, unknown> | null {
  return pushGa4Event('radar_quartier', { cta_location: ctaLocation });
}

/**
 * Fires GA4 `generate_lead` event strictly after a successful form submission AND
 * visitor analytics consent, carrying ONLY `form_name` and persisted UTM parameters
 * (zero personal data).
 */
export function trackLeadSubmit(
  formName: LeadFormName,
  options?: {
    targetDataLayer?: DataLayerEntry[];
    storage?: SessionStorageLike | null;
    utmOverrides?: UtmParams;
  }
): Record<string, unknown> | null {
  const storedUtms = getStoredUtmParams(options?.storage);
  const utms: UtmParams = { ...storedUtms, ...(options?.utmOverrides ?? {}) };
  return pushGa4Event(
    'generate_lead',
    {
      form_name: formName,
      ...utms,
    },
    options?.targetDataLayer
  );
}

/**
 * Fires GA4 `generate_lead` for the `/lancement` form without sending any personal data.
 */
export function trackLaunchLeadSubmit(
  _unusedLocation?: string,
  options?: {
    targetDataLayer?: DataLayerEntry[];
    storage?: SessionStorageLike | null;
    utmOverrides?: UtmParams;
  }
): Record<string, unknown> | null {
  return trackLeadSubmit('lancement_suisse_30j', options);
}
