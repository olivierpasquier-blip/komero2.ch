/**
 * Central runtime & environment configuration for Komero Suisse (komero.ch).
 * All links, webhooks, and legal details are driven by Vite environment variables
 * with production-safe defaults for Switzerland (CHF, FR / DE / EN, nLPD & RGPD).
 */

export type Language = 'fr' | 'de' | 'en';
export const SUPPORTED_LANGUAGES = ['fr', 'de', 'en'] as const;
export const HTML_LANG_BY_LANGUAGE: Record<Language, 'fr-CH' | 'de-CH' | 'en-CH'> = {
  fr: 'fr-CH',
  de: 'de-CH',
  en: 'en-CH',
};

export interface SiteConfig {
  siteUrl: string;
  brandName: string;
  currency: 'CHF';
  priceEssentielValue: string;
  pricePremiumValue: string;
  contactEmail: string;
  contactPhoneDisplay: string;
  contactPhoneE164: string;
  subscriptionEmail: string;
  subscriptionNotice: string;
  stripeLinkEssentiel: string;
  stripeLinkPremium: string;
  stripeCustomerPortalUrl: string;
  prospectWebhookUrl: string;
  plausibleDomain: string;
  plausibleScriptUrl: string;
  legalEntityName: string;
  legalIdentityFull: string;
  legalStatus: string;
  legalDirector: string;
  legalAddress: string;
  legalSiret: string;
  legalVatMention: string;
  legalHostName: string;
  legalHostAddress: string;
  legalHostWebsite: string;
  launchOfferTotalSpots: number;
  launchOfferRemainingSpots: number;
  mathieuLinkedInUrl: string;
}

type EnvRecord = Record<string, string | undefined>;

const runtimeEnv: EnvRecord =
  (import.meta as unknown as { env?: EnvRecord }).env ?? {};

function readEnv(source: EnvRecord, key: string): string {
  const raw = source[key];
  return typeof raw === 'string' ? raw.trim() : '';
}

function isValidHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

/**
 * Contact & résiliation sans engagement (unifié sur contact@komero.fr).
 */
export const SUBSCRIPTION_MANAGEMENT_EMAIL = 'contact@komero.fr';
export const SUBSCRIPTION_MANAGEMENT_NOTICE =
  'Pour gérer, modifier ou résilier votre abonnement sans engagement, utilisez le portail client ou écrivez à contact@komero.fr';

/**
 * Webhook Make de production pour la capture des prospects (Contact / Démo / Diagnostic).
 */
const DEFAULT_PROSPECT_WEBHOOK_URL =
  'https://hook.eu1.make.com/2qqcqy4tjhpbjlx3nge5ms3vh3rwyk1t';

/**
 * Anciens liens Stripe obsolètes bloqués afin d'éviter toute régression.
 */
const DEPRECATED_STRIPE_LINKS = new Set<string>([
  'https://buy.stripe.com/4gM4gA15Udk82J6dGb6Ri02',
  'https://buy.stripe.com/14A14o7uidk85Vi7hN6Ri01',
  'https://buy.stripe.com/00w8wQg5a40Z2e954f67S04',
  'https://buy.stripe.com/28E8wQ9GMgNLg4Z9kv67S03',
  'https://buy.stripe.com/00w6oI8CI6977yt1S367S06',
  'https://buy.stripe.com/dRm14o06c7db9GB40b67S05',
  // Liens en euros du site français (19,95 / 49,95 EUR), à ne jamais utiliser en Suisse
  'https://buy.stripe.com/4gMaEY01Q5RG5VidGb6Ri04',
  'https://buy.stripe.com/8x2dRa15Ucg44Re7hN6Ri07',
]);

function readStripeLink(
  source: EnvRecord,
  envKeys: readonly string[],
  fallbackUrl: string
): string {
  for (const key of envKeys) {
    const candidate = readEnv(source, key);
    if (!isValidHttpUrl(candidate)) continue;
    const normalized = candidate.replace(/\/+$/, '');
    if (DEPRECATED_STRIPE_LINKS.has(normalized)) {
      continue;
    }
    return candidate;
  }
  return fallbackUrl;
}

/** Lien Stripe Suisse Formule Essentiel (24 CHF / mois, essai 14 jours avec carte) */
const DEFAULT_STRIPE_ESSENTIEL_URL = 'https://buy.stripe.com/dRm28s8ym6VK3Na31x6Ri0g';

/** Lien Stripe Suisse Formule Premium (59 CHF / mois, essai 14 jours avec carte) */
const DEFAULT_STRIPE_PREMIUM_URL = 'https://buy.stripe.com/fZu28s4i67ZObfC9pV6Ri0h';

/** Identité légale complète — Entrepreneur individuel (EI) */
export const DEFAULT_LEGAL_ENTITY_NAME = 'Olivier PASQUIER, EI';
export const DEFAULT_LEGAL_STATUS = 'Entreprise individuelle (droit français)';
export const DEFAULT_LEGAL_SIRET = '504 500 349 00023';
export const DEFAULT_LEGAL_ADDRESS = '34 chemin des Balmes, 69110 Sainte-Foy-lès-Lyon, France';
export const DEFAULT_LEGAL_IDENTITY_FULL =
  'Olivier PASQUIER, entrepreneur individuel (EI), exerçant sous le nom commercial Komero — SIRET 504 500 349 00023 — 34 chemin des Balmes, 69110 Sainte-Foy-lès-Lyon, France';
export const DEFAULT_VAT_MENTION = 'TVA non applicable, art. 293 B du CGI';

function readSanitizedSiret(source: EnvRecord): string {
  const raw = readEnv(source, 'VITE_LEGAL_SIRET');
  if (!raw || /rcs/i.test(raw) || /en cours/i.test(raw)) {
    return DEFAULT_LEGAL_SIRET;
  }
  return raw;
}

function readSanitizedAddress(source: EnvRecord): string {
  const raw = readEnv(source, 'VITE_LEGAL_ADDRESS');
  if (!raw || /sainte foy les lyon$/i.test(raw)) {
    return DEFAULT_LEGAL_ADDRESS;
  }
  return raw;
}

function readSanitizedEntityName(source: EnvRecord): string {
  const raw = readEnv(source, 'VITE_LEGAL_ENTITY_NAME');
  if (!raw || /rcs/i.test(raw) || /—/.test(raw) || /soci[ée]t[ée]/i.test(raw)) {
    return DEFAULT_LEGAL_ENTITY_NAME;
  }
  return raw;
}

/**
 * Offre de lancement en Suisse : 30 jours offerts aux 5 premiers commerces.
 * Pour mettre à jour le nombre de places restantes, modifiez DEFAULT_LAUNCH_REMAINING_SPOTS
 * ci-dessous (ou définissez VITE_LAUNCH_SPOTS_REMAINING dans Vercel).
 */
export const DEFAULT_LAUNCH_TOTAL_SPOTS = 5;
export const DEFAULT_LAUNCH_REMAINING_SPOTS = 5;

function readLaunchRemainingSpots(source: EnvRecord): number {
  const raw = readEnv(source, 'VITE_LAUNCH_SPOTS_REMAINING');
  if (!raw) return DEFAULT_LAUNCH_REMAINING_SPOTS;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed) || parsed < 0 || parsed > DEFAULT_LAUNCH_TOTAL_SPOTS) {
    return DEFAULT_LAUNCH_REMAINING_SPOTS;
  }
  return parsed;
}

export function buildSiteConfig(envOverrides?: EnvRecord): SiteConfig {
  const source: EnvRecord = envOverrides ? { ...runtimeEnv, ...envOverrides } : runtimeEnv;
  const portalCandidate =
    readEnv(source, 'VITE_STRIPE_PORTAL_URL') ||
    readEnv(source, 'VITE_STRIPE_CUSTOMER_PORTAL_URL');
  const webhookCandidate =
    readEnv(source, 'VITE_PROSPECT_WEBHOOK_URL') || DEFAULT_PROSPECT_WEBHOOK_URL;
  const plausibleScriptCandidate = readEnv(source, 'VITE_PLAUSIBLE_SCRIPT_URL');
  const vatCandidate = readEnv(source, 'VITE_VAT_MENTION') || readEnv(source, 'VITE_LEGAL_VAT_MENTION');
  const mathieuLinkedInCandidate = readEnv(source, 'VITE_MATHIEU_LINKEDIN_URL');

  return {
    siteUrl: 'https://www.komero.ch',
    brandName: 'Komero',
    currency: 'CHF',
    priceEssentielValue: '24',
    pricePremiumValue: '59',
    contactEmail: 'contact@komero.fr',
    contactPhoneDisplay: '+33 7 68 49 66 26',
    contactPhoneE164: '+33768496626',
    subscriptionEmail: SUBSCRIPTION_MANAGEMENT_EMAIL,
    subscriptionNotice: SUBSCRIPTION_MANAGEMENT_NOTICE,
    stripeLinkEssentiel: readStripeLink(
      source,
      ['VITE_STRIPE_LINK_ESSENTIEL_CHF', 'VITE_STRIPE_LINK_ESSENTIEL'],
      DEFAULT_STRIPE_ESSENTIEL_URL
    ),
    stripeLinkPremium: readStripeLink(
      source,
      ['VITE_STRIPE_LINK_PREMIUM_CHF', 'VITE_STRIPE_LINK_PREMIUM'],
      DEFAULT_STRIPE_PREMIUM_URL
    ),
    stripeCustomerPortalUrl: isValidHttpUrl(portalCandidate) ? portalCandidate : '',
    prospectWebhookUrl: isValidHttpUrl(webhookCandidate) ? webhookCandidate : '',
    plausibleDomain: readEnv(source, 'VITE_PLAUSIBLE_DOMAIN'),
    plausibleScriptUrl: isValidHttpUrl(plausibleScriptCandidate)
      ? plausibleScriptCandidate
      : 'https://plausible.io/js/script.js',
    legalEntityName: readSanitizedEntityName(source),
    legalIdentityFull: DEFAULT_LEGAL_IDENTITY_FULL,
    legalStatus: DEFAULT_LEGAL_STATUS,
    legalDirector: 'Olivier PASQUIER',
    legalAddress: readSanitizedAddress(source),
    legalSiret: readSanitizedSiret(source),
    legalVatMention: vatCandidate || DEFAULT_VAT_MENTION,
    legalHostName: 'Vercel Inc.',
    legalHostAddress: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis',
    legalHostWebsite: 'https://vercel.com',
    launchOfferTotalSpots: DEFAULT_LAUNCH_TOTAL_SPOTS,
    launchOfferRemainingSpots: readLaunchRemainingSpots(source),
    mathieuLinkedInUrl: isValidHttpUrl(mathieuLinkedInCandidate) ? mathieuLinkedInCandidate : '',
  };
}

export const createSiteConfig = buildSiteConfig;

export const SITE_CONFIG: SiteConfig = buildSiteConfig();

const PORTAL_SUBJECTS: Record<Language, string> = {
  fr: 'Gestion / Résiliation abonnement Komero Suisse',
  de: 'Verwaltung / Kündigung Komero Abo Schweiz',
  en: 'Manage / Cancel Komero Switzerland Subscription',
};

const PORTAL_BODIES: Record<Language, string> = {
  fr: "Bonjour Komero,\n\nJe souhaite gérer, modifier ou résilier mon abonnement Komero.\n\nNom de mon commerce :\nEmail utilisé lors de la souscription Stripe :\nDemande :\n",
  de: "Guten Tag Komero-Team,\n\nIch möchte mein Komero-Abonnement verwalten, ändern oder kündigen.\n\nName meines Geschäfts:\nBei Stripe verwendete E-Mail-Adresse:\nAnliegen:\n",
  en: "Hello Komero team,\n\nI would like to manage, update, or cancel my Komero subscription.\n\nShop name:\nEmail used for Stripe checkout:\nRequest:\n",
};

const PORTAL_NOTICES: Record<Language, string> = {
  fr: 'Pour gérer, modifier ou résilier votre abonnement sans engagement en 1 clic, accédez à votre portail client ou écrivez à contact@komero.fr',
  de: 'Um Ihr Abo ohne Vertragsbindung mit 1 Klick zu verwalten oder zu kündigen, nutzen Sie das Kundenportal oder schreiben Sie an contact@komero.fr',
  en: 'To manage, update, or cancel your no-commitment subscription in 1 click, use the customer portal or email contact@komero.fr',
};

/**
 * Returns the live Stripe Customer Portal URL if configured,
 * or falls back gracefully to a localized pre-filled mailto:contact@komero.fr link.
 */
export function getSubscriptionPortalAction(
  config: SiteConfig = SITE_CONFIG,
  lang: Language = 'fr'
): {
  href: string;
  isExternalPortal: boolean;
  notice: string;
  email: string;
} {
  const notice = PORTAL_NOTICES[lang];
  if (config.stripeCustomerPortalUrl) {
    return {
      href: config.stripeCustomerPortalUrl,
      isExternalPortal: true,
      notice,
      email: config.subscriptionEmail,
    };
  }

  const subject = encodeURIComponent(PORTAL_SUBJECTS[lang]);
  const body = encodeURIComponent(PORTAL_BODIES[lang]);
  return {
    href: `mailto:${config.subscriptionEmail}?subject=${subject}&body=${body}`,
    isExternalPortal: false,
    notice,
    email: config.subscriptionEmail,
  };
}
