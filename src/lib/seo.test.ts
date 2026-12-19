import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  SUPPORTED_LANGUAGES,
  buildSiteConfig,
  getSubscriptionPortalAction,
  SITE_CONFIG,
} from '../config/siteConfig';
import {
  PAGE_SEO,
  PAGE_SEO_BY_LANG,
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
  getCanonicalUrl,
  getPageSeo,
  isLegalRoutePath,
  normalizeRoutePath,
  type RoutePath,
} from './seo';
import {
  PRERENDER_ROUTES,
  buildRouteHeadTags,
  injectPrerenderedPage,
} from './prerenderUtils';
import {
  CGV_ARTICLES,
  CONFIDENTIALITE_SECTIONS,
  MENTIONS_LEGALES_SECTIONS,
  buildLegalContent,
} from '../data/legalContent';
import { ASSETS, getAdjacentFeatures } from '../data/komeroContent';
import { TRANSLATIONS } from '../i18n/translations';
import { INDUSTRY_ROUTE_PATHS } from '../i18n/industryTranslations';
import { MOCKUP_TRANSLATIONS } from '../i18n/mockupTranslations';

test('all 21 routes across FR, DE, and EN have clean metadata, canonical https://komero.ch, and optimized /assets/ paths', () => {
  const routes = Object.keys(PAGE_SEO) as RoutePath[];
  assert.equal(routes.length, 21);
  assert.equal(SITE_ORIGIN, 'https://komero.ch');

  assert.equal(
    PAGE_SEO['/'].title,
    'Komero : avis Google, réseaux et SMS pour commerçants suisses — 30 jours offerts'
  );
  assert.equal(
    PAGE_SEO['/'].description,
    'Komero prépare vos réponses aux avis Google, vos posts et vos SMS d’appels manqués. Vous validez. 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire.'
  );
  assert.equal(
    PAGE_SEO['/avis-google-ia'].title,
    'Avis Google IA & visibilité locale | Komero'
  );

  for (const lang of SUPPORTED_LANGUAGES) {
    const seoMap = PAGE_SEO_BY_LANG[lang];
    assert.equal(Object.keys(seoMap).length, 21);

    for (const route of routes) {
      const meta = seoMap[route];
      assert.ok(meta.title.length >= 15, `Empty/short title for [${lang}] ${route}`);
      assert.ok(meta.description.length >= 60, `Empty/short description for [${lang}] ${route}`);
      assert.equal(
        meta.robots,
        isLegalRoutePath(route) ? 'noindex, follow' : 'index, follow',
        `Unexpected robots directive on [${lang}] ${route}: ${meta.robots}`
      );
    }
  }

  for (const assetPath of Object.values(ASSETS)) {
    assert.ok(
      assetPath.startsWith('/assets/') &&
        !assetPath.includes('Capture_d__cran') &&
        !assetPath.includes('Screenshot_') &&
        !assetPath.includes('/aistudio/'),
      `Unoptimized asset path: ${assetPath}`
    );
  }
});

test('normalizeRoutePath resolves canonical routes, redirects wheel aliases to /tarifs, and preserves /repondeur-sms-whatsapp', () => {
  assert.equal(normalizeRoutePath('/gestion-fiche-google/'), '/gestion-fiche-google');
  assert.equal(normalizeRoutePath('/avis-google-ia/'), '/avis-google-ia');
  assert.equal(normalizeRoutePath('/repondeur-sms-whatsapp/'), '/repondeur-sms-whatsapp');
  assert.equal(normalizeRoutePath('/assistant-whatsapp-appel-manque'), '/repondeur-sms-whatsapp');
  assert.equal(normalizeRoutePath('/tarifs/'), '/tarifs');
  assert.equal(normalizeRoutePath('/commander'), '/tarifs');
  assert.equal(normalizeRoutePath('/roue-de-la-chance/'), '/tarifs');
  assert.equal(normalizeRoutePath('/roue-de-la-fortune'), '/tarifs');
  assert.equal(normalizeRoutePath('/roue-chance'), '/tarifs');
  assert.equal(normalizeRoutePath('/lancement/'), '/lancement');
  assert.equal(normalizeRoutePath('/qui-sommes-nous/'), '/qui-sommes-nous');
  assert.equal(normalizeRoutePath('/a-propos/'), '/qui-sommes-nous');
  assert.equal(normalizeRoutePath('/qui-suis-je'), '/qui-sommes-nous');
  assert.equal(normalizeRoutePath('/informations-legales'), '/informations-legales');
  assert.equal(normalizeRoutePath('/mentions-legales'), '/mentions-legales');
  assert.equal(normalizeRoutePath('/cgv'), '/cgv');
  assert.equal(normalizeRoutePath('/confidentialite'), '/confidentialite');
  assert.equal(normalizeRoutePath('/contact'), '/contact');
  for (const industryPath of INDUSTRY_ROUTE_PATHS) {
    assert.equal(normalizeRoutePath(`${industryPath}/`), industryPath);
  }
  assert.equal(normalizeRoutePath('/inexistant'), '/');
});

test('SoftwareApplication JSON-LD contains 19.90 and 49.90 CHF plans on https://komero.ch', () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    const schema = buildSoftwareApplicationJsonLd(lang) as {
      '@type': string;
      name: string;
      applicationCategory: string;
      url: string;
      offers: Array<{ price: string; priceCurrency: string; url: string }>;
    };
    assert.equal(schema['@type'], 'SoftwareApplication');
    assert.equal(schema.name, 'Komero');
    assert.equal(schema.applicationCategory, 'BusinessApplication');
    assert.equal(schema.url, 'https://komero.ch');
    assert.equal(schema.offers.length, 2);
    assert.equal(schema.offers[0].price, '19.90');
    assert.equal(schema.offers[0].priceCurrency, 'CHF');
    assert.equal(schema.offers[1].price, '49.90');
    assert.equal(schema.offers[1].priceCurrency, 'CHF');
    assert.equal(schema.offers[0].url, 'https://komero.ch/tarifs');
    assert.equal(schema.offers[1].url, 'https://komero.ch/tarifs');
    assert.ok(!JSON.stringify(schema).toLowerCase().includes('whatsapp'));
    assert.ok(!JSON.stringify(schema).toLowerCase().includes('roue de la chance'));
  }
});

test('Organization JSON-LD, EI legal identity, SIRET sanitization, and CHF CGV stay compliant', () => {
  const org = buildOrganizationJsonLd() as {
    '@type': string;
    name: string;
    legalName: string;
    url: string;
    email: string;
    telephone: string;
    areaServed: string;
    sameAs?: unknown;
    identifier: { propertyID: string; value: string };
    address: { streetAddress: string; postalCode: string; addressLocality: string; addressCountry: string };
  };
  assert.equal(org['@type'], 'Organization');
  assert.equal(org.name, 'Komero');
  assert.equal(org.legalName, 'Olivier PASQUIER, entrepreneur individuel');
  assert.equal(org.url, 'https://komero.ch');
  assert.equal(org.email, 'contact@komero.fr');
  assert.equal(org.telephone, '+33768496626');
  assert.equal(org.areaServed, 'CH');
  assert.equal(org.sameAs, undefined);
  assert.equal(org.identifier.propertyID, 'SIRET');
  assert.equal(org.identifier.value, '50450034900023');
  assert.equal(org.address.streetAddress, '34 chemin des Balmes');
  assert.equal(org.address.postalCode, '69110');
  assert.equal(org.address.addressLocality, 'Sainte-Foy-lès-Lyon');
  assert.equal(org.address.addressCountry, 'FR');

  // Verify Mentions légales has EI identity, exact SIRET, contact@komero.fr, zero RCS
  const mentionsText = JSON.stringify(MENTIONS_LEGALES_SECTIONS);
  assert.ok(mentionsText.includes('Olivier PASQUIER, EI'));
  assert.ok(mentionsText.includes('Entreprise individuelle (droit français)'));
  assert.ok(mentionsText.includes('504 500 349 00023'));
  assert.ok(mentionsText.includes('34 chemin des Balmes, 69110 Sainte-Foy-lès-Lyon, France'));
  assert.ok(mentionsText.includes('contact@komero.fr'));
  assert.ok(mentionsText.includes('+33 7 68 49 66 26'));
  assert.ok(mentionsText.includes('2 rue Kellermann, 59100 Roubaix'));
  assert.ok(!/\bRCS\b/i.test(mentionsText));

  // Verify CGV reflects the single 30-day no-card launch offer + pricing / VAT clauses without RCS or info@komero
  assert.equal(CGV_ARTICLES.length, 8);
  const cgvText = JSON.stringify(CGV_ARTICLES);
  assert.ok(cgvText.includes('19,90 CHF'));
  assert.ok(cgvText.includes('49,90 CHF'));
  assert.ok(cgvText.includes('les 5 premiers commerces suisses bénéficient de 30 jours offerts'));
  assert.ok(cgvText.includes('sans carte bancaire'));
  assert.ok(cgvText.includes('arrêt automatique à la fin des 30 jours'));
  assert.ok(cgvText.includes('TVA non applicable, art. 293 B du CGI'));
  assert.ok(cgvText.includes('droit applicable au siège de Komero'));
  assert.ok(!/\bRCS\b/i.test(cgvText));
  assert.ok(!/info@komero/i.test(cgvText));
  assert.equal(CGV_ARTICLES[3].includePortalAction, true);

  assert.ok(CONFIDENTIALITE_SECTIONS.some((s) => s.paragraphs.join(' ').includes('nLPD')));
  assert.ok(!/\bRCS\b/i.test(JSON.stringify(CONFIDENTIALITE_SECTIONS)));

  // Verify DE and EN legal docs
  const legalDe = buildLegalContent(SITE_CONFIG, 'de');
  assert.equal(legalDe.cgvArticles.length, 8);
  assert.ok(legalDe.cgvArticles[2].paragraphs.join(' ').includes('19,90 CHF'));
  assert.ok(legalDe.confidentialite.some((s) => s.paragraphs.join(' ').includes('revDSG')));
  assert.ok(!/\bRCS\b/i.test(JSON.stringify(legalDe)));

  const legalEn = buildLegalContent(SITE_CONFIG, 'en');
  assert.equal(legalEn.cgvArticles.length, 8);
  assert.ok(legalEn.cgvArticles[2].paragraphs.join(' ').includes('19.90 CHF'));
  assert.ok(legalEn.confidentialite.some((s) => s.paragraphs.join(' ').includes('FADP')));
  assert.ok(!/\bRCS\b/i.test(JSON.stringify(legalEn)));

  // Verify polluted RCS env var is sanitized to the official SIRET
  const sanitizedConfig = buildSiteConfig({
    VITE_LEGAL_SIRET: '504500349 Rcs Lyon',
    VITE_STRIPE_PORTAL_URL: 'https://billing.stripe.com/p/login/test_komero_ch',
  });
  assert.equal(sanitizedConfig.legalSiret, '504 500 349 00023');

  const portalAction = getSubscriptionPortalAction(sanitizedConfig, 'fr');
  assert.equal(portalAction.isExternalPortal, true);
  assert.equal(portalAction.href, 'https://billing.stripe.com/p/login/test_komero_ch');
  assert.equal(portalAction.email, 'contact@komero.fr');

  const portalDefault = getSubscriptionPortalAction(SITE_CONFIG, 'de');
  assert.equal(portalDefault.isExternalPortal, false);
  assert.ok(portalDefault.href.startsWith('mailto:contact@komero.fr'));
  assert.ok(portalDefault.notice.includes('contact@komero.fr'));
});

test('getAdjacentFeatures cycles cleanly through all 6 feature pages in all languages', () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    const first = getAdjacentFeatures('/avis-google-ia', lang);
    assert.equal(first.previous.path, '/veille-concurrence');
    assert.equal(first.next.path, '/gestion-fiche-google');

    const gbp = getAdjacentFeatures('/gestion-fiche-google', lang);
    assert.equal(gbp.previous.path, '/avis-google-ia');
    assert.equal(gbp.next.path, '/reseaux-sociaux');

    const last = getAdjacentFeatures('/veille-concurrence', lang);
    assert.equal(last.previous.path, '/campagnes-sms-flash');
    assert.equal(last.next.path, '/avis-google-ia');
  }
});

test('FAQPage and BreadcrumbList JSON-LD build valid structured items with https://komero.ch', () => {
  const faq = buildFaqPageJsonLd([
    { id: 'q1', question: 'Est-ce sans engagement ?', answer: 'Oui, résiliable en 1 clic.' },
  ]) as { '@type': string; mainEntity: unknown[] };
  assert.equal(faq['@type'], 'FAQPage');
  assert.equal(faq.mainEntity.length, 1);

  const crumb = buildBreadcrumbJsonLd('/tarifs', 'de') as {
    itemListElement: Array<{ name: string; item: string }>;
  };
  assert.equal(crumb.itemListElement.length, 2);
  assert.equal(crumb.itemListElement[0].name, 'Startseite');
  assert.equal(crumb.itemListElement[0].item, 'https://komero.ch/');
  assert.equal(crumb.itemListElement[1].name, getPageSeo('/tarifs', 'de').breadcrumbLabel);
  assert.equal(crumb.itemListElement[1].item, getCanonicalUrl('/tarifs'));
});

test('SSG prerendering scopes SoftwareApplication to /, FAQPage to /tarifs & /metiers/*, omits hreflang, and marks legal routes noindex', () => {
  assert.equal(PRERENDER_ROUTES.length, 19);
  assert.ok(PRERENDER_ROUTES.some((r) => r.urlPath === '/lancement'));
  assert.ok(PRERENDER_ROUTES.some((r) => r.urlPath === '/qui-sommes-nous'));
  assert.ok(!PRERENDER_ROUTES.some((r) => r.urlPath === '/a-propos'));
  assert.ok(PRERENDER_ROUTES.some((r) => r.urlPath === '/repondeur-sms-whatsapp'));
  assert.ok(!PRERENDER_ROUTES.some((r) => r.urlPath.includes('roue')));

  const baseTemplate = `<!doctype html>
<html lang="fr-CH">
  <head>
    <title>Default</title>
    <meta name="description" content="Default desc" />
    <link rel="canonical" href="https://komero.ch/" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

  const homeHtml = injectPrerenderedPage(baseTemplate, '/', '<main><h1>Komero</h1></main>', 'fr');
  assert.ok(homeHtml.includes('<html lang="fr-CH">'));
  assert.ok(homeHtml.includes('<link rel="canonical" href="https://komero.ch/" />'));
  assert.ok(!homeHtml.includes('hreflang='));
  assert.ok(homeHtml.includes('"@type":"Organization"'));
  assert.ok(homeHtml.includes('"@type":"SoftwareApplication"'));
  assert.ok(!homeHtml.includes('"@type":"FAQPage"'));
  assert.ok(homeHtml.includes('<div id="root"><main><h1>Komero</h1></main></div>'));

  const pricingHead = buildRouteHeadTags('/tarifs', 'fr');
  assert.ok(pricingHead.includes('https://komero.ch/tarifs'));
  assert.ok(pricingHead.includes('"@type":"FAQPage"'));
  assert.ok(!pricingHead.includes('"@type":"SoftwareApplication"'));
  assert.ok(!pricingHead.includes('hreflang='));

  const teamHead = buildRouteHeadTags('/qui-sommes-nous', 'fr');
  assert.ok(teamHead.includes('https://komero.ch/qui-sommes-nous'));
  assert.ok(teamHead.includes('<meta name="robots" content="index, follow" />'));
  assert.ok(!teamHead.includes('"@type":"SoftwareApplication"'));
  assert.ok(!teamHead.includes('"@type":"FAQPage"'));

  const launchHead = buildRouteHeadTags('/lancement', 'fr');
  assert.ok(launchHead.includes('https://komero.ch/lancement'));
  assert.ok(launchHead.includes('<meta name="robots" content="index, follow" />'));

  const legalHead = buildRouteHeadTags('/mentions-legales', 'fr');
  assert.ok(legalHead.includes('<meta name="robots" content="noindex, follow" />'));

  for (const industryPath of INDUSTRY_ROUTE_PATHS) {
    const head = buildRouteHeadTags(industryPath, 'fr');
    assert.ok(head.includes(`https://komero.ch${industryPath}`));
    assert.ok(head.includes('"@type":"FAQPage"'));
    assert.ok(!head.includes('"@type":"SoftwareApplication"'));
    assert.ok(!head.includes('hreflang='));
  }
});

test('commercial translations, mockups, and SEO metadata satisfy all wording, badge, and compliance rules', () => {
  const forbiddenPatterns = [
    /le plus choisi/i,
    /recommandation google maps/i,
    /\bRCS\b/,
    /info@komero\.(fr|ch)/i,
    /07 68 49 66 26/,
    /whatsapp/i,
    /roue de la chance/i,
    /roue de la fortune/i,
    /glücksrad/i,
    /lucky wheel/i,
    /wheel of fortune/i,
    /planity\s*\/\s*treatwell/i,
    /95\s*%/,
    /98\s*%/,
    /\btop 3\b/i,
    /en 12 s/i,
    /en 12 secondes/i,
    /rembourse/i,
    /\b7 jours\b/i,
    /\b14 jours\b/i,
    /\b7 Tage\b/i,
    /\b14 Tage\b/i,
    /\b7 days\b/i,
    /\b14 days\b/i,
    /empreinte/i,
    /8e jour|15e jour/i,
    /\b0 CHF\b|\bCHF 0\b/i,
    /pilote\s+suisse/i,
    /commerçant\s+pilote/i,
    /bêta-?test/i,
    /jean\s+d\./i,
    /voyant/i,
  ];

  // Strip the preserved route URL /repondeur-sms-whatsapp before scanning for WhatsApp
  const cleanForScan = (raw: string) => raw.replace(/\/repondeur-sms-whatsapp/g, '');
  const serializedTranslations = cleanForScan(JSON.stringify(TRANSLATIONS));
  const serializedMockups = cleanForScan(JSON.stringify(MOCKUP_TRANSLATIONS));
  const serializedSeo = cleanForScan(JSON.stringify(PAGE_SEO_BY_LANG));

  for (const pattern of forbiddenPatterns) {
    assert.ok(
      !pattern.test(serializedTranslations),
      `Forbidden wording matched ${pattern} in TRANSLATIONS`
    );
    assert.ok(
      !pattern.test(serializedMockups),
      `Forbidden wording matched ${pattern} in MOCKUP_TRANSLATIONS`
    );
    assert.ok(
      !pattern.test(serializedSeo),
      `Forbidden wording matched ${pattern} in PAGE_SEO_BY_LANG`
    );
  }

  // /avis-google-ia H1
  assert.equal(
    TRANSLATIONS.fr.featurePages['/avis-google-ia'].headline,
    'Réponses aux Avis Google & suivi de votre visibilité locale'
  );

  // Standardized 6 feature names in FR levers
  const leverTitles = TRANSLATIONS.fr.home.levers.map((l) => l.title);
  assert.deepEqual(leverTitles, [
    'Réponses aux Avis Google',
    'Gestion de votre Fiche Google',
    'Rattrapage d’appels manqués',
    'Réseaux Sociaux Express',
    'Campagnes Promo Flash SMS',
    'Visibilité IA & Bilan mensuel',
  ]);
});

test('public/sitemap.xml, public/llms.txt, public/robots.txt, and vercel.json match https://komero.ch SEO requirements', () => {
  const rootDir = process.cwd();
  const sitemapXml = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(rootDir, 'public/llms.txt'), 'utf8');
  const robotsTxt = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf8');
  const vercelJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8')) as {
    redirects: Array<{ source: string; destination: string; statusCode: number }>;
    headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }>;
    rewrites: Array<{ source: string; destination: string }>;
  };

  assert.ok(sitemapXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(sitemapXml.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'));
  assert.ok(!sitemapXml.includes('www.komero.ch'));

  const expectedSitemapUrls = [
    'https://komero.ch/',
    'https://komero.ch/lancement',
    'https://komero.ch/tarifs',
    'https://komero.ch/gestion-fiche-google',
    'https://komero.ch/avis-google-ia',
    'https://komero.ch/reseaux-sociaux',
    'https://komero.ch/repondeur-sms-whatsapp',
    'https://komero.ch/campagnes-sms-flash',
    'https://komero.ch/veille-concurrence',
    'https://komero.ch/metiers/boulangerie-patisserie',
    'https://komero.ch/metiers/salon-coiffure-beaute',
    'https://komero.ch/metiers/restaurant-cafe',
    'https://komero.ch/metiers/caviste-epicerie-fine',
    'https://komero.ch/metiers/boutique-independante',
    'https://komero.ch/qui-sommes-nous',
    'https://komero.ch/contact',
  ];

  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locMatches, expectedSitemapUrls);
  assert.ok(!sitemapXml.includes('/mentions-legales'));
  assert.ok(!sitemapXml.includes('/cgv'));
  assert.ok(!sitemapXml.includes('/confidentialite'));
  assert.ok(!sitemapXml.includes('/roue-de-la-chance'));
  assert.ok(!sitemapXml.includes('/a-propos'));

  assert.ok(robotsTxt.includes('Sitemap: https://komero.ch/sitemap.xml'));
  assert.ok(!robotsTxt.includes('www.komero.ch'));

  assert.ok(llmsTxt.includes('contact@komero.fr'));
  assert.ok(llmsTxt.includes('+33 7 68 49 66 26'));
  assert.ok(llmsTxt.includes('https://komero.ch/lancement'));
  assert.ok(llmsTxt.includes('https://komero.ch/qui-sommes-nous'));
  assert.ok(!/info@komero|roue de la chance|roue de la fortune|\bRCS\b|www\.komero\.ch/i.test(llmsTxt));

  const wheelRedirects = vercelJson.redirects.filter(
    (r) =>
      ['/roue-de-la-chance', '/roue-de-la-fortune', '/roue-chance'].includes(r.source) &&
      r.destination === '/tarifs' &&
      r.statusCode === 301
  );
  assert.equal(wheelRedirects.length, 3);
  const teamRedirects = vercelJson.redirects.filter(
    (r) =>
      ['/a-propos', '/qui-suis-je'].includes(r.source) &&
      r.destination === '/qui-sommes-nous' &&
      r.statusCode === 301
  );
  assert.equal(teamRedirects.length, 2);
  assert.ok(
    !vercelJson.redirects.some((r) => r.source === '/repondeur-sms-whatsapp'),
    'Sitemap URL /repondeur-sms-whatsapp must stay preserved'
  );
});
