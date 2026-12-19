export const GTM_CONTAINER_ID = 'GTM-NH87K4J4';
export const UTM_STORAGE_KEY = 'komero_ch_utm_v1';

export const UTM_PARAM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
] as const;

export type UtmParamKey = (typeof UTM_PARAM_KEYS)[number];
export type UtmParams = Partial<Record<UtmParamKey, string>>;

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

export type DataLayerEntry = DataLayerPageViewEvent | Record<string, unknown> | IArguments;

declare global {
  interface Window {
    dataLayer?: DataLayerEntry[];
    gtag?: (...args: unknown[]) => void;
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
): Record<string, unknown> {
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
 * Pushes a SPA `page_view` event into `window.dataLayer` without ever re-injecting GTM scripts.
 */
export function trackPageView(
  params: {
    pagePath: string;
    pageTitle: string;
    pageLocation: string;
  },
  targetDataLayer?: DataLayerEntry[]
): DataLayerPageViewEvent | null {
  const dedupeKey = `${params.pagePath}|${params.pageTitle}`;
  if (lastTrackedPathKey === dedupeKey) {
    return null;
  }
  lastTrackedPathKey = dedupeKey;

  const eventPayload: DataLayerPageViewEvent = {
    event: 'page_view',
    page_path: params.pagePath,
    page_title: params.pageTitle,
    page_location: params.pageLocation,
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

/**
 * Fires GA4 `reserver_place` event when clicking "Réserver ma place" / "Je réserve ma place".
 */
export function trackReserveSpotClick(
  ctaLocation: string,
  options?: {
    targetDataLayer?: DataLayerEntry[];
    storage?: SessionStorageLike | null;
  }
): Record<string, unknown> {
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

/**
 * Fires GA4 `generate_lead` event when submitting the `/lancement` reservation form,
 * carrying the selected canton and persisted UTM parameters.
 */
export function trackLaunchLeadSubmit(
  canton: string,
  options?: {
    targetDataLayer?: DataLayerEntry[];
    storage?: SessionStorageLike | null;
    utmOverrides?: UtmParams;
  }
): Record<string, unknown> {
  const storedUtms = getStoredUtmParams(options?.storage);
  const utms: UtmParams = { ...storedUtms, ...(options?.utmOverrides ?? {}) };
  return pushGa4Event(
    'generate_lead',
    {
      canton,
      form_name: 'lancement_suisse_30j',
      ...utms,
    },
    options?.targetDataLayer
  );
}
