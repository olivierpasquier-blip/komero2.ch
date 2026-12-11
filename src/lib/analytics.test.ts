import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GTM_CONTAINER_ID,
  resetAnalyticsTrackerForTests,
  trackPageView,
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
  assert.equal(essentielFr?.ctaLabel, 'Démarrer (14 jours gratuits)');
  assert.equal(premiumFr?.ctaLabel, 'Démarrer (14 jours gratuits)');

  const plansDe = getPricingPlans('de');
  assert.equal(plansDe[0].name, 'Paket Basis');
  assert.equal(plansDe[0].price, '19,90 CHF');
  assert.equal(plansDe[0].ctaLabel, 'Jetzt starten (14 Tage gratis)');
  assert.equal(plansDe[1].price, '49,90 CHF');
  assert.equal(plansDe[1].badgeLabel, 'Das umfassendste');
  assert.ok(plansDe[1].annualNote?.includes('39,90 CHF'));

  const plansEn = getPricingPlans('en');
  assert.equal(plansEn[0].name, 'Essential Plan');
  assert.equal(plansEn[0].price, '19.90 CHF');
  assert.equal(plansEn[0].ctaLabel, 'Start now (14 days free)');
  assert.equal(plansEn[1].price, '49.90 CHF');
  assert.equal(plansEn[1].badgeLabel, 'Most complete');
  assert.ok(plansEn[1].annualNote?.includes('39.90 CHF'));

  assert.ok(
    PRICING_FAQ.some(
      (item) =>
        item.id === 'resiliation-1-clic' &&
        item.answer.includes('contact@komero.fr') &&
        !item.answer.includes('info@komero')
    )
  );
  assert.ok(PRICING_FAQ[0].answer.includes('14 jours d’essai gratuit'));
  assert.ok(
    getPricingFaq('de').some(
      (item) => item.answer.includes('contact@komero.fr') && !item.answer.includes('info@komero')
    )
  );
  assert.ok(
    getPricingFaq('en').some(
      (item) => item.answer.includes('contact@komero.fr') && !item.answer.includes('info@komero')
    )
  );

  assert.equal(essentielFr?.featureLinks?.[0], '/avis-google-ia');
  assert.equal(essentielFr?.featureLinks?.[1], '/gestion-fiche-google');
  assert.ok(essentielFr?.features[0].includes('Réponses aux Avis Google'));
  assert.ok(essentielFr?.features[1].includes('Gestion de votre Fiche Google'));
  assert.ok(premiumFr?.features.some((f) => f.includes('150 SMS')));
  assert.ok(premiumFr?.features.some((f) => f.includes('Visibilité IA & Bilan mensuel')));

  for (const lang of ['fr', 'de', 'en'] as const) {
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
    assert.ok(getPricingFaq(lang).some((item) => item.id === 'gestion-fiche-google'));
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
