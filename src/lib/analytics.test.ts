import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GTM_CONTAINER_ID,
  captureUtmParams,
  getStoredUtmParams,
  resetAnalyticsTrackerForTests,
  trackLaunchLeadSubmit,
  trackPageView,
  trackReserveSpotClick,
} from './analytics';
import {
  PRICING_FAQ,
  PRICING_PLANS,
  STRIPE_LINKS,
  getPricingComparisonRows,
  getPricingFaq,
  getPricingPlans,
} from '../data/komeroContent';
import { SITE_CONFIG, buildSiteConfig } from '../config/siteConfig';

test('GTM container ID, Swiss CHF Stripe links, pricing plans, and contact coordinates match exact specifications', () => {
  assert.equal(GTM_CONTAINER_ID, 'GTM-NH87K4J4');
  assert.equal(STRIPE_LINKS.essentiel, 'https://buy.stripe.com/4gMaEY01Q5RG5VidGb6Ri04');
  assert.equal(STRIPE_LINKS.premium, 'https://buy.stripe.com/8x2dRa15Ucg44Re7hN6Ri07');
  assert.equal(SITE_CONFIG.siteUrl, 'https://komero.ch');
  assert.equal(SITE_CONFIG.contactEmail, 'contact@komero.fr');
  assert.equal(SITE_CONFIG.subscriptionEmail, 'contact@komero.fr');
  assert.equal(SITE_CONFIG.contactPhoneDisplay, '+33 7 68 49 66 26');
  assert.equal(SITE_CONFIG.contactPhoneE164, '+33768496626');
  assert.equal(SITE_CONFIG.currency, 'CHF');
  assert.equal(SITE_CONFIG.priceEssentielValue, '19.90');
  assert.equal(SITE_CONFIG.pricePremiumValue, '49.90');

  const upgradedFromOldEnv = buildSiteConfig({
    VITE_STRIPE_LINK_ESSENTIEL: 'https://buy.stripe.com/4gM4gA15Udk82J6dGb6Ri02',
    VITE_STRIPE_LINK_PREMIUM: 'https://buy.stripe.com/14A14o7uidk85Vi7hN6Ri01',
  });
  assert.equal(
    upgradedFromOldEnv.stripeLinkEssentiel,
    'https://buy.stripe.com/4gMaEY01Q5RG5VidGb6Ri04'
  );
  assert.equal(
    upgradedFromOldEnv.stripeLinkPremium,
    'https://buy.stripe.com/8x2dRa15Ucg44Re7hN6Ri07'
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
  assert.equal(essentielFr?.price, '19,90 CHF');
  assert.equal(premiumFr?.price, '49,90 CHF');
  assert.equal(premiumFr?.badgeLabel, 'La plus complète');
  assert.ok(premiumFr?.annualNote?.includes('39,90 CHF'));
  assert.ok(premiumFr?.annualNote?.includes('NFC'));
  assert.equal(essentielFr?.stripeUrl, STRIPE_LINKS.essentiel);
  assert.equal(premiumFr?.stripeUrl, STRIPE_LINKS.premium);
  assert.equal(essentielFr?.ctaLabel, 'Souscrire Essentiel (19,90 CHF/mois)');
  assert.equal(premiumFr?.ctaLabel, 'Souscrire Premium (49,90 CHF/mois)');

  const plansDe = getPricingPlans('de');
  assert.equal(plansDe[0].name, 'Paket Basis');
  assert.equal(plansDe[0].price, '19,90 CHF');
  assert.equal(plansDe[0].ctaLabel, 'Abonnement Basis wählen (19,90 CHF/Mt.)');
  assert.equal(plansDe[1].price, '49,90 CHF');
  assert.equal(plansDe[1].badgeLabel, 'Das umfassendste');
  assert.ok(plansDe[1].annualNote?.includes('39,90 CHF'));

  const plansEn = getPricingPlans('en');
  assert.equal(plansEn[0].name, 'Essential Plan');
  assert.equal(plansEn[0].price, '19.90 CHF');
  assert.equal(plansEn[0].ctaLabel, 'Choose Essential (19.90 CHF/mo)');
  assert.equal(plansEn[1].price, '49.90 CHF');
  assert.equal(plansEn[1].badgeLabel, 'Most complete');
  assert.ok(plansEn[1].annualNote?.includes('39.90 CHF'));

  // Exact 7 FAQ accordion items in FR, DE, and EN
  assert.equal(PRICING_FAQ.length, 7);
  assert.equal(PRICING_FAQ[0].id, 'publie-a-ma-place');
  assert.ok(PRICING_FAQ[1].answer.includes('sans carte bancaire'));
  assert.ok(PRICING_FAQ[2].answer.includes('automatiquement'));
  assert.ok(PRICING_FAQ[3].answer.includes('10 minutes'));
  assert.ok(PRICING_FAQ[4].answer.includes('numéros suisses'));
  assert.ok(PRICING_FAQ[5].answer.includes('OVH'));
  assert.ok(PRICING_FAQ[5].answer.includes('nLPD'));
  assert.ok(PRICING_FAQ[5].answer.includes('RGPD'));
  assert.equal(PRICING_FAQ[6].id, 'aise-informatique');

  assert.equal(essentielFr?.featureLinks?.[0], '/avis-google-ia');
  assert.equal(essentielFr?.featureLinks?.[1], '/gestion-fiche-google');
  assert.ok(essentielFr?.features[0].includes('Réponses aux Avis Google'));
  assert.ok(essentielFr?.features[1].includes('Gestion de votre Fiche Google'));
  assert.ok(premiumFr?.features.some((f) => f.includes('150 SMS')));
  assert.ok(premiumFr?.features.some((f) => f.includes('Visibilité IA & Bilan mensuel')));

  for (const lang of ['fr', 'de', 'en'] as const) {
    assert.equal(getPricingFaq(lang).length, 7);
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
      rows.some((r) => r.id === 'nfc-kit' && r.essentiel === false && Boolean(r.premium))
    );
  }
});

test('trackPageView pushes page_view events to dataLayer on route change and deduplicates identical consecutive calls', () => {
  resetAnalyticsTrackerForTests();
  const dataLayer: Array<Record<string, unknown> | IArguments> = [];

  const first = trackPageView(
    {
      pagePath: '/',
      pageTitle: 'Komero : avis Google, réseaux et SMS pour commerçants',
      pageLocation: 'https://komero.ch/',
    },
    dataLayer
  );
  assert.ok(first);
  assert.equal(dataLayer.length, 1);
  assert.deepEqual(dataLayer[0], {
    event: 'page_view',
    page_path: '/',
    page_title: 'Komero : avis Google, réseaux et SMS pour commerçants',
    page_location: 'https://komero.ch/',
  });

  const duplicate = trackPageView(
    {
      pagePath: '/',
      pageTitle: 'Komero : avis Google, réseaux et SMS pour commerçants',
      pageLocation: 'https://komero.ch/',
    },
    dataLayer
  );
  assert.equal(duplicate, null);
  assert.equal(dataLayer.length, 1);

  const second = trackPageView(
    {
      pagePath: '/contact',
      pageTitle: 'Contact & Démo 5 min — Komero Suisse',
      pageLocation: 'https://komero.ch/contact',
    },
    dataLayer
  );
  assert.ok(second);
  assert.equal(dataLayer.length, 2);
  assert.equal((dataLayer[1] as Record<string, unknown>).page_path, '/contact');
});

test('UTM params persist in session storage and GA4 events reserver_place and generate_lead fire cleanly', () => {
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

  const dataLayer: Array<Record<string, unknown> | IArguments> = [];
  trackReserveSpotClick('top_banner', { targetDataLayer: dataLayer, storage: mockStorage });
  trackLaunchLeadSubmit('Genève', { targetDataLayer: dataLayer, storage: mockStorage });

  assert.equal(dataLayer.length, 2);
  assert.equal((dataLayer[0] as Record<string, unknown>).event, 'reserver_place');
  assert.equal((dataLayer[0] as Record<string, unknown>).cta_location, 'top_banner');
  assert.equal((dataLayer[0] as Record<string, unknown>).utm_source, 'linkedin');

  assert.equal((dataLayer[1] as Record<string, unknown>).event, 'generate_lead');
  assert.equal((dataLayer[1] as Record<string, unknown>).canton, 'Genève');
  assert.equal((dataLayer[1] as Record<string, unknown>).utm_campaign, 'lancement_ch');
});
