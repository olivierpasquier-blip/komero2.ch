import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GTM_CONTAINER_ID,
  captureUtmParams,
  getStoredUtmParams,
  hasAnalyticsConsent,
  resetAnalyticsTrackerForTests,
  sanitizeAnalyticsLocation,
  trackLaunchLeadSubmit,
  trackLeadSubmit,
  trackPageView,
  trackReserveSpotClick,
} from './analytics';
import {
  COOKIE_CONSENT_MAX_AGE_MS,
  GTM_SCRIPT_ID,
  applyCookieConsent,
  buildGtmConsentState,
  clearGoogleAnalyticsCookies,
  readStoredCookieConsent,
  resetCookieConsentStateForTests,
  saveCookieConsent,
  setActiveCookieConsent,
} from './cookieConsent';
import {
  PRICING_FAQ,
  PRICING_PLANS,
  STRIPE_LINKS,
  getPricingComparisonRows,
  getPricingFaq,
  getPricingPlans,
  getSmsResponderFaq,
} from '../data/komeroContent';
import { SITE_CONFIG, buildSiteConfig } from '../config/siteConfig';

test('GTM container ID, Swiss CHF Stripe links, pricing plans, and contact coordinates match exact specifications', () => {
  assert.equal(GTM_CONTAINER_ID, 'GTM-NH87K4J4');
  assert.equal(STRIPE_LINKS.essentiel, 'https://buy.stripe.com/dRm28s8ym6VK3Na31x6Ri0g');
  assert.equal(STRIPE_LINKS.premium, 'https://buy.stripe.com/fZu28s4i67ZObfC9pV6Ri0h');
  assert.equal(SITE_CONFIG.siteUrl, 'https://www.komero.ch');
  assert.equal(SITE_CONFIG.contactEmail, 'contact@komero.fr');
  assert.equal(SITE_CONFIG.subscriptionEmail, 'contact@komero.fr');
  assert.equal(SITE_CONFIG.contactPhoneDisplay, '+33 7 68 49 66 26');
  assert.equal(SITE_CONFIG.contactPhoneE164, '+33768496626');
  assert.equal(SITE_CONFIG.currency, 'CHF');
  assert.equal(SITE_CONFIG.priceEssentielValue, '24');
  assert.equal(SITE_CONFIG.pricePremiumValue, '59');

  const upgradedFromOldEnv = buildSiteConfig({
    VITE_STRIPE_LINK_ESSENTIEL: 'https://buy.stripe.com/4gM4gA15Udk82J6dGb6Ri02',
    VITE_STRIPE_LINK_PREMIUM: 'https://buy.stripe.com/14A14o7uidk85Vi7hN6Ri01',
  });
  assert.equal(
    upgradedFromOldEnv.stripeLinkEssentiel,
    'https://buy.stripe.com/dRm28s8ym6VK3Na31x6Ri0g'
  );
  assert.equal(
    upgradedFromOldEnv.stripeLinkPremium,
    'https://buy.stripe.com/fZu28s4i67ZObfC9pV6Ri0h'
  );

  const customChfOverride = buildSiteConfig({
    VITE_STRIPE_LINK_ESSENTIEL_CHF: 'https://buy.stripe.com/custom_essentiel_chf',
    VITE_STRIPE_LINK_PREMIUM_CHF: 'https://buy.stripe.com/custom_premium_chf',
  });
  assert.equal(
    customChfOverride.stripeLinkEssentiel,
    'https://buy.stripe.com/custom_essentiel_chf'
  );
  assert.equal(
    customChfOverride.stripeLinkPremium,
    'https://buy.stripe.com/custom_premium_chf'
  );

  const essentielFr = PRICING_PLANS.find((p) => p.id === 'essentiel');
  const premiumFr = PRICING_PLANS.find((p) => p.id === 'premium');
  assert.equal(essentielFr?.price, '24 CHF');
  assert.equal(essentielFr?.dailyPriceNote, '0,80 CHF par jour');
  assert.equal(essentielFr?.objective, 'Être visible et répondre à vos avis');
  assert.equal(premiumFr?.price, '59 CHF');
  assert.equal(premiumFr?.objective, 'Tout Essentiel, et chaque appel manqué reçoit un SMS');
  assert.equal(premiumFr?.badgeLabel, 'La plus complète');
  assert.equal(essentielFr?.stripeUrl, STRIPE_LINKS.essentiel);
  assert.equal(premiumFr?.stripeUrl, STRIPE_LINKS.premium);
  assert.equal(essentielFr?.ctaLabel, 'Souscrire Essentiel (24 CHF/mois)');
  assert.equal(premiumFr?.ctaLabel, 'Souscrire Premium (59 CHF/mois)');

  const plansDe = getPricingPlans('de');
  assert.equal(plansDe[0].name, 'Paket Basis');
  assert.equal(plansDe[0].price, '24 CHF');
  assert.equal(plansDe[0].dailyPriceNote, '0,80 CHF pro Tag');
  assert.equal(plansDe[0].objective, 'Sichtbar sein und auf Ihre Bewertungen antworten');
  assert.equal(plansDe[0].ctaLabel, 'Abonnement Basis wählen (24 CHF/Mt.)');
  assert.equal(plansDe[1].price, '59 CHF');
  assert.equal(plansDe[1].objective, 'Alles aus Basis, plus automatische SMS bei jedem verpassten Anruf');
  assert.equal(plansDe[1].ctaLabel, 'Abonnement Premium wählen (59 CHF/Mt.)');
  assert.equal(plansDe[1].badgeLabel, 'Das umfassendste');

  const plansEn = getPricingPlans('en');
  assert.equal(plansEn[0].name, 'Essential Plan');
  assert.equal(plansEn[0].price, '24 CHF');
  assert.equal(plansEn[0].dailyPriceNote, '0.80 CHF per day');
  assert.equal(plansEn[0].objective, 'Be visible and reply to your reviews');
  assert.equal(plansEn[0].ctaLabel, 'Choose Essential (24 CHF/mo)');
  assert.equal(plansEn[1].price, '59 CHF');
  assert.equal(plansEn[1].objective, 'Everything in Essential, plus an SMS for every missed call');
  assert.equal(plansEn[1].ctaLabel, 'Choose Premium (59 CHF/mo)');
  assert.equal(plansEn[1].badgeLabel, 'Most complete');

  // Exact 10 FAQ accordion items in FR, DE, and EN
  assert.equal(PRICING_FAQ.length, 10);
  assert.equal(PRICING_FAQ[0].id, 'publie-a-ma-place');
  assert.ok(PRICING_FAQ[0].answer.includes('vous validez avant publication'));
  assert.ok(PRICING_FAQ[1].answer.includes('sans carte bancaire'));
  assert.ok(PRICING_FAQ[5].answer.includes('automatiquement'));
  assert.ok(PRICING_FAQ[2].answer.includes('10 minutes'));
  assert.ok(PRICING_FAQ[6].answer.includes('numéros suisses'));
  assert.equal(PRICING_FAQ[7].id, 'changer-numero');
  assert.equal(PRICING_FAQ[7].question, 'Dois-je changer de numéro ?');
  assert.equal(
    PRICING_FAQ[7].answer,
    "Non, vous gardez le vôtre. Quand vous ne décrochez pas, votre ligne renvoie l'appel vers Komero et un SMS part avec votre texte. Nous activons ce renvoi d'appel avec vous à la mise en route, et vous pouvez le couper quand vous voulez."
  );
  assert.equal(PRICING_FAQ[8].id, 'hebergement-donnees');
  assert.ok(PRICING_FAQ[8].answer.includes('Vercel Inc.'));
  assert.ok(
    PRICING_FAQ[8].answer.includes('440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis')
  );
  assert.ok(!/OVH/i.test(PRICING_FAQ[8].answer));
  assert.ok(PRICING_FAQ[8].answer.includes('nLPD'));
  assert.ok(PRICING_FAQ[8].answer.includes('RGPD'));
  assert.equal(PRICING_FAQ[9].id, 'aise-informatique');

  assert.equal(essentielFr?.featureLinks?.[0], '/avis-google-ia');
  assert.equal(essentielFr?.featureLinks?.[1], '/gestion-fiche-google');
  assert.ok(essentielFr?.features[0].includes('Réponses aux Avis Google'));
  assert.ok(essentielFr?.features[1].includes('Gestion de votre Fiche Google'));
  assert.ok(premiumFr?.features.some((f) => f.includes('150 SMS')));
  assert.ok(premiumFr?.features.some((f) => f.includes('Veille du quartier et bilan mensuel')));

  for (const lang of ['fr', 'de', 'en'] as const) {
    const faqList = getPricingFaq(lang);
    assert.equal(faqList.length, 10);
    assert.ok(faqList.some((item) => item.id === 'changer-numero'));
    const smsFaq = getSmsResponderFaq(lang);
    assert.ok(smsFaq.length >= 1);
    assert.equal(smsFaq[0].id, 'changer-numero');
    assert.equal(
      smsFaq[0].answer,
      faqList.find((item) => item.id === 'changer-numero')?.answer
    );
    assert.ok(
      faqList.some((item) => item.id === 'hebergement-donnees' && item.answer.includes('Vercel Inc.'))
    );
    const rows = getPricingComparisonRows(lang);
    assert.ok(
      rows.some(
        (r) =>
          r.id === 'gbp-core' &&
          r.path === '/gestion-fiche-google' &&
          r.essentiel === true &&
          r.premium === true
      )
    );
    assert.ok(
      rows.some(
        (r) => r.id === 'market-watch' && r.essentiel === false && r.premium === true
      )
    );
    assert.ok(
      rows.some(
        (r) => r.id === 'monthly-report' && r.essentiel === false && r.premium === true
      )
    );
    assert.ok(
      !rows.some((r) => r.id === 'nfc-kit'),
      `Annual NFC promo row must not exist on komero.ch (${lang})`
    );
  }
});

test('trackPageView pushes page_view events only after analytics consent and deduplicates identical consecutive calls', () => {
  resetAnalyticsTrackerForTests();
  resetCookieConsentStateForTests();
  const dataLayer: Array<Record<string, unknown> | readonly unknown[] | IArguments> = [];

  // Without visitor consent, nothing is pushed
  const blocked = trackPageView(
    {
      pagePath: '/',
      pageTitle: 'Komero : avis Google, réseaux et SMS en Suisse romande',
      pageLocation: 'https://www.komero.ch/',
    },
    dataLayer
  );
  assert.equal(blocked, null);
  assert.equal(dataLayer.length, 0);

  // After analytics consent is granted, page_view fires and deduplicates
  setActiveCookieConsent({ analytics: true, marketing: false });
  const first = trackPageView(
    {
      pagePath: '/',
      pageTitle: 'Komero : avis Google, réseaux et SMS en Suisse romande',
      pageLocation: 'https://www.komero.ch/',
    },
    dataLayer
  );
  assert.ok(first);
  assert.equal(dataLayer.length, 1);
  assert.deepEqual(dataLayer[0], {
    event: 'page_view',
    page_path: '/',
    page_title: 'Komero : avis Google, réseaux et SMS en Suisse romande',
    page_location: 'https://www.komero.ch/',
  });

  const duplicate = trackPageView(
    {
      pagePath: '/',
      pageTitle: 'Komero : avis Google, réseaux et SMS en Suisse romande',
      pageLocation: 'https://www.komero.ch/',
    },
    dataLayer
  );
  assert.equal(duplicate, null);
  assert.equal(dataLayer.length, 1);

  const second = trackPageView(
    {
      pagePath: '/contact',
      pageTitle: 'Contact & Démo 15 min — Komero Suisse',
      pageLocation: 'https://www.komero.ch/contact',
    },
    dataLayer
  );
  assert.ok(second);
  assert.equal(dataLayer.length, 2);
  assert.equal((dataLayer[1] as Record<string, unknown>).page_path, '/contact');
  resetCookieConsentStateForTests();
});

test('UTM params persist in session storage and GA4 events reserver_place and generate_lead fire only after consent with zero PII', () => {
  resetCookieConsentStateForTests();
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };

  const captured = captureUtmParams(
    '?utm_source=linkedin&utm_medium=social&utm_campaign=lancement_ch&utm_content=post1',
    mockStorage
  );
  assert.deepEqual(captured, {
    utm_source: 'linkedin',
    utm_medium: 'social',
    utm_campaign: 'lancement_ch',
    utm_content: 'post1',
  });
  assert.deepEqual(getStoredUtmParams(mockStorage), captured);

  // Subsequent navigation without query string keeps stored UTMs
  const retained = captureUtmParams('', mockStorage);
  assert.deepEqual(retained, captured);

  const dataLayer: Array<Record<string, unknown> | readonly unknown[] | IArguments> = [];

  // Strictly blocked before consent
  assert.equal(
    trackLeadSubmit('radar_suisse', { targetDataLayer: dataLayer, storage: mockStorage }),
    null
  );
  assert.equal(dataLayer.length, 0);

  // Fired cleanly after visitor accepts audience measurement
  setActiveCookieConsent({ analytics: true, marketing: false });
  trackReserveSpotClick('top_banner', { targetDataLayer: dataLayer, storage: mockStorage });
  trackLaunchLeadSubmit('Genève', { targetDataLayer: dataLayer, storage: mockStorage });
  trackLeadSubmit('radar_suisse', { targetDataLayer: dataLayer, storage: mockStorage });
  trackLeadSubmit('contact_suisse', { targetDataLayer: dataLayer, storage: mockStorage });

  assert.equal(dataLayer.length, 4);
  assert.equal((dataLayer[0] as Record<string, unknown>).event, 'reserver_place');
  assert.equal((dataLayer[0] as Record<string, unknown>).cta_location, 'top_banner');
  assert.equal((dataLayer[0] as Record<string, unknown>).utm_source, 'linkedin');

  const launchLead = dataLayer[1] as Record<string, unknown>;
  assert.equal(launchLead.event, 'generate_lead');
  assert.equal(launchLead.form_name, 'lancement_suisse_30j');
  assert.equal(launchLead.utm_campaign, 'lancement_ch');
  assert.equal('canton' in launchLead, false);
  assert.equal('email' in launchLead, false);
  assert.equal('tel' in launchLead, false);
  assert.equal('commerce' in launchLead, false);

  const radarLead = dataLayer[2] as Record<string, unknown>;
  assert.equal(radarLead.event, 'generate_lead');
  assert.equal(radarLead.form_name, 'radar_suisse');
  assert.equal(radarLead.utm_source, 'linkedin');
  assert.equal('canton' in radarLead, false);

  const contactLead = dataLayer[3] as Record<string, unknown>;
  assert.equal(contactLead.event, 'generate_lead');
  assert.equal(contactLead.form_name, 'contact_suisse');
  assert.equal(contactLead.utm_medium, 'social');
  resetCookieConsentStateForTests();
});

test('cookie consent persists for 6 months, gates GTM loading with Consent Mode v2, deletes _ga cookies on withdrawal, and strips non-UTM URL params', () => {
  resetAnalyticsTrackerForTests();
  resetCookieConsentStateForTests();

  assert.equal(
    sanitizeAnalyticsLocation(
      'https://www.komero.ch/contact?motif=audit&email=test@example.ch&tel=0791234567&utm_source=linkedin&utm_campaign=suisse'
    ),
    'https://www.komero.ch/contact?utm_source=linkedin&utm_campaign=suisse'
  );
  assert.equal(
    sanitizeAnalyticsLocation('https://www.komero.ch/lancement?commerce=Boulangerie'),
    'https://www.komero.ch/lancement'
  );

  // Default state without consent is strictly denied
  assert.equal(hasAnalyticsConsent([]), false);

  // 6-month persistence and expiration
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
  const t0 = Date.UTC(2026, 0, 1);
  const saved = saveCookieConsent({ analytics: true, marketing: false }, mockStorage, t0);
  assert.equal(saved.expiresAt, t0 + COOKIE_CONSENT_MAX_AGE_MS);
  assert.deepEqual(readStoredCookieConsent(mockStorage, t0 + 1000)?.analytics, true);
  assert.equal(readStoredCookieConsent(mockStorage, t0 + COOKIE_CONSENT_MAX_AGE_MS + 1), null);

  // Consent Mode v2 mapping
  assert.deepEqual(buildGtmConsentState({ analytics: false, marketing: false }), {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  assert.deepEqual(buildGtmConsentState({ analytics: true, marketing: false }), {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  assert.deepEqual(buildGtmConsentState({ analytics: true, marketing: true }), {
    analytics_storage: 'granted',
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
  });

  // Simulated DOM/Window: refusal must NOT load GTM; acceptance loads GTM once with Consent Mode v2; withdrawal removes _ga cookies
  const appendedScripts: Array<{ id: string; src: string; async: boolean }> = [];
  const writtenCookies: string[] = [];
  let currentCookieHeader = '_ga=GA1.1.12345.67890; _ga_NH87K4J4=GS1.1.abc; _gid=GA1.2.999';
  const mockDoc = {
    get cookie() {
      return currentCookieHeader;
    },
    set cookie(val: string) {
      writtenCookies.push(val);
    },
    getElementById: (id: string) => appendedScripts.find((s) => s.id === id) ?? null,
    createElement: () => ({ id: '', src: '', async: false }),
    head: {
      appendChild: (node: { id: string; src: string; async: boolean }) => {
        appendedScripts.push(node);
        return node;
      },
    },
  } as unknown as Document;

  const mockWin = {
    dataLayer: [] as Array<Record<string, unknown> | readonly unknown[] | IArguments>,
    location: { hostname: 'www.komero.ch' },
  } as unknown as Window;

  // 1) Refusal before ever accepting: GTM script MUST NOT be injected
  applyCookieConsent({ analytics: false, marketing: false }, { win: mockWin, doc: mockDoc });
  assert.equal(appendedScripts.length, 0);
  assert.equal(hasAnalyticsConsent(mockWin.dataLayer), false);

  // 2) Acceptance of analytics only: pushes Consent Mode v2 default + update and injects GTM script once
  applyCookieConsent({ analytics: true, marketing: false }, { win: mockWin, doc: mockDoc });
  assert.equal(appendedScripts.length, 1);
  assert.equal(appendedScripts[0].id, GTM_SCRIPT_ID);
  assert.equal(
    appendedScripts[0].src,
    `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`
  );
  assert.equal(hasAnalyticsConsent(mockWin.dataLayer), true);

  const pv = trackPageView(
    {
      pagePath: '/contact',
      pageTitle: 'Contact',
      pageLocation: 'https://www.komero.ch/contact?email=secret@example.ch&utm_source=google',
    },
    mockWin.dataLayer
  );
  assert.ok(pv);
  assert.equal(pv.page_location, 'https://www.komero.ch/contact?utm_source=google');

  // 3) Withdrawal of consent: updates Consent Mode v2 to denied and deletes _ga, _ga_*, _gid cookies
  writtenCookies.length = 0;
  applyCookieConsent({ analytics: false, marketing: false }, { win: mockWin, doc: mockDoc });
  assert.equal(appendedScripts.length, 1); // never re-injected
  assert.equal(hasAnalyticsConsent(mockWin.dataLayer), false);
  assert.ok(writtenCookies.some((c) => c.startsWith('_ga=;') && c.includes('Max-Age=0')));
  assert.ok(writtenCookies.some((c) => c.startsWith('_ga_NH87K4J4=;') && c.includes('domain=.komero.ch')));
  assert.ok(writtenCookies.some((c) => c.startsWith('_gid=;') && c.includes('Max-Age=0')));

  // Direct helper test
  const cleared = clearGoogleAnalyticsCookies(mockDoc, 'www.komero.ch');
  assert.deepEqual(cleared.sort(), ['_ga', '_ga_NH87K4J4', '_gid']);
  resetCookieConsentStateForTests();
});

test('Komero team devices (visite_interne) never load GTM, even with consent', () => {
  const appended: unknown[] = [];
  const doc = {
    getElementById: () => null,
    createElement: () => ({}),
    head: { appendChild: (node: unknown) => appended.push(node) },
  } as unknown as Document;
  const win = {
    dataLayer: [],
    komeroVisiteInterne: true,
    location: { hostname: 'www.komero.ch' },
  } as unknown as Window;
  applyCookieConsent({ analytics: true, marketing: true }, { win, doc });
  assert.equal(appended.length, 0);
});
