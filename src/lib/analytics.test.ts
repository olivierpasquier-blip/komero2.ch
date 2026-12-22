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

  // Exact 8 FAQ accordion items in FR, DE, and EN
  assert.equal(PRICING_FAQ.length, 8);
  assert.equal(PRICING_FAQ[0].id, 'publie-a-ma-place');
  assert.ok(PRICING_FAQ[0].answer.includes('validez chaque réponse aux avis'));
  assert.ok(PRICING_FAQ[1].answer.includes('sans carte bancaire'));
  assert.ok(PRICING_FAQ[2].answer.includes('automatiquement'));
  assert.ok(PRICING_FAQ[3].answer.includes('10 minutes'));
  assert.ok(PRICING_FAQ[4].answer.includes('numéros suisses'));
  assert.equal(PRICING_FAQ[5].id, 'changer-numero');
  assert.equal(PRICING_FAQ[5].question, 'Dois-je changer de numéro ?');
  assert.equal(
    PRICING_FAQ[5].answer,
    'Non, vous gardez votre numéro actuel. Olivier vous aide à tout brancher.'
  );
  assert.equal(PRICING_FAQ[6].id, 'hebergement-donnees');
  assert.ok(PRICING_FAQ[6].answer.includes('Vercel Inc.'));
  assert.ok(
    PRICING_FAQ[6].answer.includes('440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis')
  );
  assert.ok(!/OVH/i.test(PRICING_FAQ[6].answer));
  assert.ok(PRICING_FAQ[6].answer.includes('nLPD'));
  assert.ok(PRICING_FAQ[6].answer.includes('RGPD'));
  assert.equal(PRICING_FAQ[7].id, 'aise-informatique');

  assert.equal(essentielFr?.featureLinks?.[0], '/avis-google-ia');
  assert.equal(essentielFr?.featureLinks?.[1], '/gestion-fiche-google');
  assert.ok(essentielFr?.features[0].includes('Réponses aux Avis Google'));
  assert.ok(essentielFr?.features[1].includes('Gestion de votre Fiche Google'));
  assert.ok(premiumFr?.features.some((f) => f.includes('150 SMS')));
  assert.ok(premiumFr?.features.some((f) => f.includes('Visibilité IA & Bilan mensuel')));

  for (const lang of ['fr', 'de', 'en'] as const) {
    const faqList = getPricingFaq(lang);
    assert.equal(faqList.length, 8);
    assert.ok(faqList.some((item) => item.id === 'changer-numero'));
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

test('trackPageView pushes page_view events to dataLayer on route change and deduplicates identical consecutive calls', () => {
  resetAnalyticsTrackerForTests();
  const dataLayer: Array<Record<string, unknown> | IArguments> = [];

  const first = trackPageView(
    {
      pagePath: '/',
      pageTitle: 'Komero : avis Google, réseaux et SMS pour commerçants',
      pageLocation: 'https://www.komero.ch/',
    },
    dataLayer
  );
  assert.ok(first);
  assert.equal(dataLayer.length, 1);
  assert.deepEqual(dataLayer[0], {
    event: 'page_view',
    page_path: '/',
    page_title: 'Komero : avis Google, réseaux et SMS pour commerçants',
    page_location: 'https://www.komero.ch/',
  });

  const duplicate = trackPageView(
    {
      pagePath: '/',
      pageTitle: 'Komero : avis Google, réseaux et SMS pour commerçants',
      pageLocation: 'https://www.komero.ch/',
    },
    dataLayer
  );
  assert.equal(duplicate, null);
  assert.equal(dataLayer.length, 1);

  const second = trackPageView(
    {
      pagePath: '/contact',
      pageTitle: 'Contact & Démo 5 min — Komero Suisse',
      pageLocation: 'https://www.komero.ch/contact',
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
