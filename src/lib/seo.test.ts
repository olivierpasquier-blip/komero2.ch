import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from '../App';
import {
  SUPPORTED_LANGUAGES,
  buildSiteConfig,
  getSubscriptionPortalAction,
  SITE_CONFIG,
} from '../config/siteConfig';
import {
  FR_SITE_ORIGIN,
  LOGO_IMAGE_URL,
  PAGE_SEO,
  PAGE_SEO_BY_LANG,
  SITE_ORIGIN,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
  buildTeamPersonsJsonLd,
  getCanonicalUrl,
  getHreflangAlternates,
  getLocalizedPath,
  getPageOgImage,
  getPageOgType,
  getPageSeo,
  isBlogRoutePath,
  isLegalRoutePath,
  localizeHref,
  normalizeRoutePath,
  parseLocalizedPath,
  type RoutePath,
} from './seo';
import {
  BLOG_ARTICLES,
  BLOG_ARTICLE_PATHS,
  formatIsoDateToFrNumeric,
  getRelatedBlogArticles,
  type BlogArticlePath,
} from '../data/blogArticles';
import {
  LOCALIZED_PRERENDER_ROUTES,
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

test('all 29 routes across FR, DE, and EN have clean metadata, canonical https://www.komero.ch, and optimized /assets/ paths', () => {
  const routes = Object.keys(PAGE_SEO) as RoutePath[];
  assert.equal(routes.length, 29);
  assert.equal(SITE_ORIGIN, 'https://www.komero.ch');
  assert.equal(FR_SITE_ORIGIN, 'https://www.komero.fr');

  assert.equal(
    PAGE_SEO['/'].title,
    'Komero : assistant IA avis et fiche Google en Suisse'
  );
  assert.equal(
    PAGE_SEO['/'].description,
    "Komero prépare vos réponses aux avis Google, vos posts et vos SMS d'appels manqués. Vous validez. 30 jours offerts aux 5 premiers commerces suisses."
  );
  assert.equal(
    PAGE_SEO['/avis-google-ia'].title,
    'Réponses aux avis Google pour commerçants suisses | Komero'
  );

  for (const lang of SUPPORTED_LANGUAGES) {
    const seoMap = PAGE_SEO_BY_LANG[lang];
    assert.equal(Object.keys(seoMap).length, 29);

    for (const route of routes) {
      const meta = seoMap[route];
      const isBlogArticle = BLOG_ARTICLE_PATHS.includes(route as BlogArticlePath);
      const maxTitleLength = isBlogArticle ? 70 : 60;
      const minPublicDescLength = isBlogArticle ? 110 : 120;
      assert.ok(meta.title.length >= 15, `Empty/short title for [${lang}] ${route}: (${meta.title.length}) ${meta.title}`);
      assert.ok(
        meta.title.length <= maxTitleLength,
        `Title exceeds ${maxTitleLength} chars for [${lang}] ${route}: (${meta.title.length}) "${meta.title}"`
      );
      assert.ok(
        meta.description.length <= 155,
        `Description exceeds 155 chars for [${lang}] ${route}: (${meta.description.length}) "${meta.description}"`
      );
      if (isLegalRoutePath(route)) {
        assert.ok(meta.description.length >= 60, `Empty/short legal description for [${lang}] ${route}`);
      } else {
        assert.ok(
          meta.description.length >= minPublicDescLength,
          `Public description under ${minPublicDescLength} chars for [${lang}] ${route}: (${meta.description.length}) "${meta.description}"`
        );
      }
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
  assert.equal(normalizeRoutePath('/blog/'), '/blog');
  for (const blogPath of BLOG_ARTICLE_PATHS) {
    assert.equal(normalizeRoutePath(`${blogPath}/`), blogPath);
  }
  for (const industryPath of INDUSTRY_ROUTE_PATHS) {
    assert.equal(normalizeRoutePath(`${industryPath}/`), industryPath);
  }
  assert.equal(normalizeRoutePath('/inexistant'), '/');
});

test('SoftwareApplication JSON-LD contains 24 and 59 CHF plans, launch offer description, and no ratings/reviews on https://www.komero.ch', () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    const schema = buildSoftwareApplicationJsonLd(lang) as {
      '@type': string;
      name: string;
      applicationCategory: string;
      url: string;
      description: string;
      aggregateRating?: unknown;
      review?: unknown;
      offers: Array<{ price: string; priceCurrency: string; url: string }>;
    };
    assert.equal(schema['@type'], 'SoftwareApplication');
    assert.equal(schema.name, 'Komero');
    assert.equal(schema.applicationCategory, 'BusinessApplication');
    assert.equal(schema.url, getCanonicalUrl('/', lang));
    assert.ok(/30 (jours|Tage|days)/i.test(schema.description));
    assert.equal(schema.aggregateRating, undefined);
    assert.equal(schema.review, undefined);
    assert.equal(schema.offers.length, 2);
    assert.equal(schema.offers[0].price, '24');
    assert.equal(schema.offers[0].priceCurrency, 'CHF');
    assert.equal(schema.offers[1].price, '59');
    assert.equal(schema.offers[1].priceCurrency, 'CHF');
    assert.equal(schema.offers[0].url, getCanonicalUrl('/tarifs', lang));
    assert.equal(schema.offers[1].url, getCanonicalUrl('/tarifs', lang));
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
    logo: string;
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
  assert.equal(org.url, 'https://www.komero.ch/');
  assert.equal(org.logo, LOGO_IMAGE_URL);
  assert.equal(org.logo, 'https://www.komero.ch/assets/komero-logo-header.png');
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
  assert.ok(mentionsText.includes('Vercel Inc.'));
  assert.ok(mentionsText.includes('440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis'));
  assert.ok(!/\bOVH\b/i.test(mentionsText));
  assert.ok(!/hébergé en Europe/i.test(mentionsText));
  assert.ok(!/\bRCS\b/i.test(mentionsText));

  // Verify CGV reflects the single 30-day no-card launch offer + pricing / VAT clauses without RCS, annual billing, or info@komero
  assert.equal(CGV_ARTICLES.length, 8);
  const cgvText = JSON.stringify(CGV_ARTICLES);
  assert.ok(cgvText.includes('24 CHF'));
  assert.ok(cgvText.includes('59 CHF'));
  assert.ok(!/19[,.]90|49[,.]90|39[,.]90|facturation annuelle/i.test(cgvText));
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
  const cookiesFr = CONFIDENTIALITE_SECTIONS.find((s) => s.id === 'cookies-analytics');
  assert.ok(cookiesFr);
  const cookiesFrText = cookiesFr.paragraphs.join(' ');
  assert.ok(cookiesFrText.includes('GTM-NH87K4J4'));
  assert.ok(cookiesFrText.includes('Consent Mode v2'));
  assert.ok(cookiesFrText.includes('6 mois'));
  assert.ok(cookiesFrText.includes('Gérer mes cookies'));
  assert.ok(cookiesFrText.includes('_ga'));
  assert.ok(!/Plausible/i.test(cookiesFrText));

  // Verify DE and EN legal docs
  const legalDe = buildLegalContent(SITE_CONFIG, 'de');
  assert.equal(legalDe.cgvArticles.length, 8);
  assert.ok(legalDe.cgvArticles[2].paragraphs.join(' ').includes('24 CHF'));
  assert.ok(legalDe.cgvArticles[2].paragraphs.join(' ').includes('59 CHF'));
  assert.ok(!/19[,.]90|49[,.]90|39[,.]90|jährlicher Zahlung/i.test(JSON.stringify(legalDe)));
  assert.ok(legalDe.confidentialite.some((s) => s.paragraphs.join(' ').includes('revDSG')));
  const cookiesDeText =
    legalDe.confidentialite.find((s) => s.id === 'cookies-analytics')?.paragraphs.join(' ') ?? '';
  assert.ok(cookiesDeText.includes('GTM-NH87K4J4'));
  assert.ok(cookiesDeText.includes('Cookies verwalten'));
  assert.ok(cookiesDeText.includes('_ga'));
  assert.ok(!/Plausible/i.test(cookiesDeText));
  assert.ok(!/\bRCS\b/i.test(JSON.stringify(legalDe)));

  const legalEn = buildLegalContent(SITE_CONFIG, 'en');
  assert.equal(legalEn.cgvArticles.length, 8);
  assert.ok(legalEn.cgvArticles[2].paragraphs.join(' ').includes('24 CHF'));
  assert.ok(legalEn.cgvArticles[2].paragraphs.join(' ').includes('59 CHF'));
  assert.ok(!/19[,.]90|49[,.]90|39[,.]90|billed annually/i.test(JSON.stringify(legalEn)));
  assert.ok(legalEn.confidentialite.some((s) => s.paragraphs.join(' ').includes('FADP')));
  const cookiesEnText =
    legalEn.confidentialite.find((s) => s.id === 'cookies-analytics')?.paragraphs.join(' ') ?? '';
  assert.ok(cookiesEnText.includes('GTM-NH87K4J4'));
  assert.ok(cookiesEnText.includes('Manage cookies'));
  assert.ok(cookiesEnText.includes('_ga'));
  assert.ok(!/Plausible/i.test(cookiesEnText));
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

test('FAQPage, BreadcrumbList, Person (/qui-sommes-nous), and hreflang build valid structured items with https://www.komero.ch', () => {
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
  assert.equal(crumb.itemListElement[0].item, 'https://www.komero.ch/de');
  assert.equal(crumb.itemListElement[1].name, getPageSeo('/tarifs', 'de').breadcrumbLabel);
  assert.equal(crumb.itemListElement[1].item, 'https://www.komero.ch/de/tarifs');

  const teamGraph = buildTeamPersonsJsonLd('fr') as {
    '@context': string;
    '@graph': Array<{ '@type': string; name: string; jobTitle: string; worksFor?: unknown; sameAs?: string[] }>;
  };
  assert.equal(teamGraph['@context'], 'https://schema.org');
  assert.equal(teamGraph['@graph'].length, 2);
  assert.equal(teamGraph['@graph'][0]['@type'], 'Person');
  assert.equal(teamGraph['@graph'][0].name, 'Olivier Pasquier');
  assert.equal(teamGraph['@graph'][0].jobTitle, 'Fondateur');
  assert.equal(teamGraph['@graph'][0].worksFor, undefined);
  assert.equal(teamGraph['@graph'][1]['@type'], 'Person');
  assert.equal(teamGraph['@graph'][1].name, 'Mathieu Guillemot');
  assert.equal(teamGraph['@graph'][1].jobTitle, 'Directeur technique');
  assert.equal(teamGraph['@graph'][1].worksFor, undefined);

  assert.deepEqual(getHreflangAlternates('/'), [
    { hrefLang: 'fr-FR', href: 'https://www.komero.fr/' },
    { hrefLang: 'fr-CH', href: 'https://www.komero.ch/' },
    { hrefLang: 'de-CH', href: 'https://www.komero.ch/de' },
    { hrefLang: 'en-CH', href: 'https://www.komero.ch/en' },
    { hrefLang: 'x-default', href: 'https://www.komero.fr/' },
  ]);
  assert.deepEqual(getHreflangAlternates('/tarifs'), [
    { hrefLang: 'fr-FR', href: 'https://www.komero.fr/tarifs' },
    { hrefLang: 'fr-CH', href: 'https://www.komero.ch/tarifs' },
    { hrefLang: 'de-CH', href: 'https://www.komero.ch/de/tarifs' },
    { hrefLang: 'en-CH', href: 'https://www.komero.ch/en/tarifs' },
    { hrefLang: 'x-default', href: 'https://www.komero.fr/tarifs' },
  ]);
  assert.deepEqual(getHreflangAlternates('/blog'), [
    { hrefLang: 'fr-FR', href: 'https://www.komero.fr/blog' },
    { hrefLang: 'fr-CH', href: 'https://www.komero.ch/blog' },
    { hrefLang: 'x-default', href: 'https://www.komero.fr/blog' },
  ]);
  assert.deepEqual(getHreflangAlternates('/mentions-legales'), []);
  for (const blogPath of BLOG_ARTICLE_PATHS) {
    assert.deepEqual(getHreflangAlternates(blogPath), []);
  }
});

test('SSG prerendering emits www.komero.ch canonicals, hreflang, twitter:url, scoped JSON-LD, and marks legal routes noindex', () => {
  assert.equal(PRERENDER_ROUTES.length, 27);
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
    <link rel="canonical" href="https://www.komero.ch/" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

  const homeHtml = injectPrerenderedPage(baseTemplate, '/', '<main><h1>Komero</h1></main>', 'fr');
  assert.ok(homeHtml.includes('<html lang="fr-CH">'));
  assert.ok(homeHtml.includes('<link rel="canonical" href="https://www.komero.ch/" />'));
  assert.ok(homeHtml.includes('<link rel="alternate" hreflang="fr-CH" href="https://www.komero.ch/" />'));
  assert.ok(homeHtml.includes('<link rel="alternate" hreflang="fr-FR" href="https://www.komero.fr/" />'));
  assert.ok(homeHtml.includes('<link rel="alternate" hreflang="x-default" href="https://www.komero.fr/" />'));
  assert.ok(homeHtml.includes('<meta name="twitter:url" content="https://www.komero.ch/" />'));
  assert.ok(homeHtml.includes('"@type":"Organization"'));
  assert.ok(homeHtml.includes('"@type":"SoftwareApplication"'));
  assert.ok(!homeHtml.includes('"@type":"BreadcrumbList"'));
  assert.ok(!homeHtml.includes('"@type":"FAQPage"'));
  assert.ok(!homeHtml.includes('"@type":"Person"'));
  assert.ok(!homeHtml.includes('https://komero.ch'));
  assert.ok(homeHtml.includes('<div id="root"><main><h1>Komero</h1></main></div>'));

  const pricingHead = buildRouteHeadTags('/tarifs', 'fr');
  assert.ok(pricingHead.includes('<link rel="canonical" href="https://www.komero.ch/tarifs" />'));
  assert.ok(pricingHead.includes('<meta name="twitter:url" content="https://www.komero.ch/tarifs" />'));
  assert.ok(pricingHead.includes('hreflang="fr-CH" href="https://www.komero.ch/tarifs"'));
  assert.ok(pricingHead.includes('hreflang="fr-FR" href="https://www.komero.fr/tarifs"'));
  assert.ok(pricingHead.includes('hreflang="x-default" href="https://www.komero.fr/tarifs"'));
  assert.ok(pricingHead.includes('"@type":"Organization"'));
  assert.ok(pricingHead.includes('"@type":"BreadcrumbList"'));
  assert.ok(pricingHead.includes('"@type":"SoftwareApplication"'));
  assert.ok(pricingHead.includes('"@type":"FAQPage"'));
  assert.ok(!pricingHead.includes('https://komero.ch'));

  const teamHead = buildRouteHeadTags('/qui-sommes-nous', 'fr');
  assert.ok(teamHead.includes('https://www.komero.ch/qui-sommes-nous'));
  assert.ok(teamHead.includes('<meta name="robots" content="index, follow" />'));
  assert.ok(teamHead.includes('"@type":"BreadcrumbList"'));
  assert.ok(teamHead.includes('"@type":"Person"'));
  assert.ok(teamHead.includes('Olivier Pasquier'));
  assert.ok(teamHead.includes('Mathieu Guillemot'));
  assert.ok(!teamHead.includes('"@type":"SoftwareApplication"'));
  assert.ok(!teamHead.includes('"@type":"FAQPage"'));

  const launchHead = buildRouteHeadTags('/lancement', 'fr');
  assert.ok(launchHead.includes('https://www.komero.ch/lancement'));
  assert.ok(launchHead.includes('hreflang="fr-FR" href="https://www.komero.fr/lancement"'));
  assert.ok(launchHead.includes('<meta name="robots" content="index, follow" />'));

  const legalHead = buildRouteHeadTags('/mentions-legales', 'fr');
  assert.ok(legalHead.includes('<meta name="robots" content="noindex, follow" />'));
  assert.ok(!legalHead.includes('hreflang='));

  for (const industryPath of INDUSTRY_ROUTE_PATHS) {
    const head = buildRouteHeadTags(industryPath, 'fr');
    assert.ok(head.includes(`https://www.komero.ch${industryPath}`));
    assert.ok(head.includes(`hreflang="fr-FR" href="https://www.komero.fr${industryPath}"`));
    assert.ok(head.includes('"@type":"BreadcrumbList"'));
    assert.ok(head.includes('"@type":"FAQPage"'));
    assert.ok(!head.includes('"@type":"SoftwareApplication"'));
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
    /\b7 Tage\b/i,
    /\b7 days\b/i,
    /empreinte/i,
    /8e jour|15e jour/i,
    /\b0 CHF\b|\bCHF 0\b/i,
    /pilote\s+suisse/i,
    /commerçant\s+pilote/i,
    /bêta-?test/i,
    /jean\s+d\./i,
    /voyant/i,
    /19[,.]90/,
    /49[,.]90/,
    /39[,.]90/,
    /en annuel|bei Jahreszahlung|billed annually|2 mois offerts|2 Monate gratis|2 months free/i,
    /\bOVH\b/i,
    /hébergé en Europe|Hébergement Europe|Hosting Europa|Hosting in Europa|in Europa gehostet|Hosted in Europe|European hosting/i,
    /chevalet|Aufsteller|countertop QR|QR code stand|QR stand/i,
    /Bilan de caisse|Kassen-Report|revenue report/i,
    /conseiller Komero|Komero-Berater|Komero advisor/i,
    /Présent à Genève et en Suisse romande/i,
    /Numéro pro dédié|Eigene Geschäftsnummer|Dedicated business number/i,
    /6h30 gagn|\+14 avis|\+14 Bewertungen|\+14 reviews/i,
    /Zéro rendez-vous perdu|Agenda complet|fauteuil se remplit rapidement|Plus aucune table perdue|0 appel perdu|zéro appel perdu/i,
    /validation avant chaque envoi|Freigabe vor jedem Versand|approval before anything goes out/i,
    /\+148\b/i,
    /Il reste 5 places|Noch 5 von 5|spots left out of/i,
    /avis Google 5★|5★-Google-Bewertung|5★ Google review|avis 5★ sur Google/i,
    /clients? satisfaits?|clientes? satisfaites?|zufriedene(?:n)? Kunden|happy shoppers|happy salon clients|happy customers/i,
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

  // Verify the 3 concrete field situations (no fake testimonials, no cities, no quotes)
  assert.deepEqual(
    TRANSLATIONS.fr.home.fieldCases.map((item) => ({
      business: item.business,
      city: item.city,
      quote: item.quote,
    })),
    [
      {
        business: 'Boulangerie',
        city: '',
        quote: 'Le téléphone sonne en plein rush : votre client reçoit aussitôt un SMS.',
      },
      {
        business: 'Salon de coiffure',
        city: '',
        quote: 'Un créneau se libère : vous prévenez vos clientes inscrites par SMS.',
      },
      {
        business: 'Caviste',
        city: '',
        quote: 'Un nouvel arrivage : une photo suffit pour préparer votre post.',
      },
    ]
  );
  for (const lang of SUPPORTED_LANGUAGES) {
    for (const item of TRANSLATIONS[lang].home.fieldCases) {
      assert.equal(item.city, '');
      assert.ok(!/[«»“”]/.test(item.quote), `Unexpected quotation marks in [${lang}] fieldCases`);
    }
  }

  // Verify TeamPage location copy & exact FR/DE/EN duo tagline across /qui-sommes-nous and /
  const teamTaglineByLang = {
    fr: 'Un expert du retail, un spécialiste du logiciel : un outil pensé pour votre magasin.',
    de: 'Ein Retail-Experte, ein Software-Spezialist: ein Werkzeug, gemacht für Ihr Geschäft.',
    en: 'A retail expert and a software specialist: a tool designed for your shop.',
  } as const;
  const homeTeamTitleByLang = {
    fr: 'L’un a tenu la boutique. L’autre a construit l’outil.',
    de: 'Der eine führte den Laden. Der andere baute das Werkzeug.',
    en: 'One ran the shop. The other built the tool.',
  } as const;

  const teamHtmlFr = renderToString(
    React.createElement(App, { initialPath: '/qui-sommes-nous', initialLanguage: 'fr' })
  );
  assert.ok(teamHtmlFr.includes('Basé à Lyon, déplacements en Suisse romande'));
  assert.ok(!teamHtmlFr.includes('Présent à Genève et en Suisse romande'));
  assert.ok(teamHtmlFr.includes('Fondateur'));
  assert.ok(teamHtmlFr.includes('Directeur technique'));

  for (const lang of SUPPORTED_LANGUAGES) {
    const teamHtml = renderToString(
      React.createElement(App, { initialPath: '/qui-sommes-nous', initialLanguage: lang })
    );
    assert.ok(teamHtml.includes(teamTaglineByLang[lang]));
    assert.ok(!teamHtml.includes('Un commerçant pour comprendre vos journées'));
    assert.ok(!teamHtml.includes('Ein Händler, der Ihren Alltag versteht'));
    assert.ok(!teamHtml.includes('A merchant who understands your days'));

    const homeHtml = renderToString(
      React.createElement(App, { initialPath: '/', initialLanguage: lang })
    );
    const teamSectionMatch = homeHtml.match(
      /<section[^>]*data-home-section="team"[^>]*>[\s\S]*?<\/section>/
    );
    assert.ok(teamSectionMatch, `Expected team section on [${lang}] /`);
    assert.ok(teamSectionMatch[0].includes(homeTeamTitleByLang[lang]));
    assert.ok(!teamSectionMatch[0].includes('<img'), `No portrait expected on [${lang}] /`);
    assert.ok(
      teamSectionMatch[0].includes('Vésenaz'),
      `Expected Geneva/Vésenaz mention preserved in [${lang}] HomePage team section`
    );
  }

  // Key H1 assertions (CRO homepage H1 across FR/DE/EN + Swiss-differentiated pages)
  assert.equal(
    TRANSLATIONS.fr.home.h1,
    'Avis Google, posts, appels manqués : ne laissez plus vos clients partir en face.'
  );
  assert.equal(
    TRANSLATIONS.de.home.h1,
    'Google-Bewertungen, Beiträge, verpasste Anrufe: Verlieren Sie keine Kunden mehr an die Konkurrenz.'
  );
  assert.equal(
    TRANSLATIONS.en.home.h1,
    'Google reviews, posts, missed calls: stop losing customers to the shop across the street.'
  );
  assert.equal(
    TRANSLATIONS.fr.googleProfile.h1,
    'Votre fiche Google à jour, jours fériés suisses compris'
  );
  assert.equal(
    TRANSLATIONS.fr.featurePages['/avis-google-ia'].headline,
    'Réponses aux avis Google, en français, en allemand ou en anglais'
  );

  // Standardized 6 feature names in FR levers
  const leverTitles = TRANSLATIONS.fr.home.levers.map((l) => l.title);
  assert.deepEqual(leverTitles, [
    'Réponses aux Avis Google',
    'Gestion de votre Fiche Google',
    'Rattrapage d’appels manqués',
    'Posts Instagram et Facebook',
    'Offres par SMS',
    'Veille du quartier et bilan mensuel',
  ]);

  // CRO & compliance verification on / (FR, DE, EN)
  const homeHtmlFr = renderToString(
    React.createElement(App, { initialPath: '/', initialLanguage: 'fr' })
  );
  const normalizeEntities = (s: string) =>
    s
      .replace(/&#x27;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');
  const homeFrDecoded = normalizeEntities(homeHtmlFr);
  assert.ok(
    homeFrDecoded.includes(
      'Vous validez en 30 secondes, vous retournez à vos clients.'
    )
  );
  assert.ok(
    homeFrDecoded.includes(
      "Bonjour, ici La Boutique de Claire. Je suis avec un client, je n'ai pas pu décrocher. Écrivez-moi ici, je vous réponds dès que possible."
    )
  );
  assert.ok(homeFrDecoded.includes('Puis, si vous voulez\u00a0: 15 minutes au téléphone'));
  assert.ok(
    homeHtmlFr.includes(
      "SMS d&#x27;appel manqué inclus dans Premium, 59 CHF/mois, sans engagement."
    ) ||
      homeHtmlFr.includes(
        "SMS d'appel manqué inclus dans Premium, 59 CHF/mois, sans engagement."
      )
  );
  assert.ok(homeHtmlFr.includes('Recevoir mon Radar Quartier gratuit'));
  assert.ok(homeHtmlFr.includes('href="/#audit-gratuit"'));
  assert.ok(homeHtmlFr.includes('Essayer Essentiel 30 jours'));
  assert.ok(homeHtmlFr.includes('data-testid="home-demo"'));
  assert.ok(homeHtmlFr.includes('Exemple'));
  assert.ok(!homeHtmlFr.includes('Vue PC'));
  assert.ok(!homeHtmlFr.includes('+148'));

  // Le bandeau du haut mène au bilan gratuit
  const bannerMatch = homeHtmlFr.match(
    /<div[^>]*data-testid="top-banner"[^>]*>[\s\S]*?<\/div>\s*<\/div>/
  );
  assert.ok(bannerMatch, 'Expected top banner');
  assert.ok(bannerMatch[0].includes('href="/#audit-gratuit"'));
  assert.ok(!bannerMatch[0].includes('href="/lancement"'));

  // Short non-clipping header CTA in all 3 languages + mobile sticky bar
  assert.equal(TRANSLATIONS.fr.nav.primaryCta, 'Mon bilan gratuit');
  assert.equal(TRANSLATIONS.de.nav.primaryCta, 'Mein Gratis-Check');
  assert.equal(TRANSLATIONS.en.nav.primaryCta, 'My free report');
  const stickyBarMatch = homeHtmlFr.match(
    /<nav[^>]*data-testid="mobile-sticky-bar"[^>]*>[\s\S]*?<\/nav>/
  );
  assert.ok(stickyBarMatch, 'Expected mobile sticky bottom bar');
  assert.ok(stickyBarMatch[0].includes('href="tel:+33768496626"'));
  assert.ok(stickyBarMatch[0].includes('href="https://wa.me/33768496626?text='));
  assert.ok(stickyBarMatch[0].includes('href="/#audit-gratuit"'));

  // Exact section order on HomePage
  const expectedHomeSectionOrder = [
    'hero',
    'before-after',
    'try',
    'trades',
    'steps',
    'day',
    'listing',
    'team',
    'proof',
    'pricing',
    'faq',
    'blog',
    'final',
  ];
  let prevSectionIdx = -1;
  for (const sectionName of expectedHomeSectionOrder) {
    const marker = `data-home-section="${sectionName}"`;
    const idx = homeHtmlFr.indexOf(marker);
    assert.ok(idx > prevSectionIdx, `Expected HomePage section "${sectionName}" in order`);
    prevSectionIdx = idx;
  }

  // Inline Radar form directly in #audit-gratuit (Google-only scope, zero ChatGPT)
  assert.ok(homeHtmlFr.includes('Sur Google, où en êtes\u2011vous face à vos voisins\u00a0?'));
  assert.ok(!homeHtmlFr.includes('sur Google Maps et ChatGPT'));
  const radarSectionMatch = homeHtmlFr.match(
    /<section[^>]*id="audit-gratuit"[^>]*>[\s\S]*?<\/section>/
  );
  assert.ok(radarSectionMatch, 'Expected #audit-gratuit Radar section');
  assert.ok(!/ChatGPT|assistants IA/i.test(radarSectionMatch[0]));
  assert.ok(homeHtmlFr.includes('data-testid="radar-inline-form"'));
  assert.ok(homeHtmlFr.includes('id="radar-commerce"'));
  assert.ok(homeHtmlFr.includes('id="radar-code-postal"'));
  assert.ok(homeHtmlFr.includes('id="radar-email"'));
  assert.ok(homeHtmlFr.includes('id="radar-tel"'));
  assert.ok(homeHtmlFr.includes('id="radar-consent"'));
  assert.ok(
    homeHtmlFr.includes(
      'Votre Radar Quartier arrive par e-mail sous 24 h. Gratuit et sans engagement.'
    )
  );
  assert.ok(homeHtmlFr.includes('data-testid="footer-manage-cookies"'));
  assert.ok(homeHtmlFr.includes('Gérer mes cookies'));

  // Verify visible spacing before Privacy Policy link on /, /contact, and /lancement in FR, DE, EN
  const consentSpacingExpectations: Array<{
    lang: 'fr' | 'de' | 'en';
    expectedPlain: string;
    forbiddenPlain: string;
  }> = [
    {
      lang: 'fr',
      expectedPlain: 'à la Politique de confidentialité',
      forbiddenPlain: 'à laPolitique de confidentialité',
    },
    {
      lang: 'de',
      expectedPlain: 'der Datenschutzerklärung',
      forbiddenPlain: 'derDatenschutzerklärung',
    },
    {
      lang: 'en',
      expectedPlain: 'our Privacy Policy',
      forbiddenPlain: 'ourPrivacy Policy',
    },
  ];
  for (const { lang, expectedPlain, forbiddenPlain } of consentSpacingExpectations) {
    for (const route of ['/', '/contact', '/lancement'] as const) {
      const html = renderToString(
        React.createElement(App, { initialPath: route, initialLanguage: lang })
      );
      const visibleText = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '');
      assert.ok(
        visibleText.includes(expectedPlain),
        `Expected visible space before Privacy Policy link ("${expectedPlain}") on [${lang}] ${route}`
      );
      assert.ok(
        !visibleText.includes(forbiddenPlain),
        `Missing visible space before Privacy Policy link ("${forbiddenPlain}") on [${lang}] ${route}`
      );
    }
  }

  // Verify DE and EN Radar heading and footer cookie button
  const homeHtmlDe = renderToString(
    React.createElement(App, { initialPath: '/', initialLanguage: 'de' })
  );
  assert.ok(homeHtmlDe.includes('Wo stehen Sie auf Google im Vergleich zu Ihren Nachbarn?'));
  assert.ok(homeHtmlDe.includes('Cookies verwalten'));

  const homeHtmlEn = renderToString(
    React.createElement(App, { initialPath: '/', initialLanguage: 'en' })
  );
  assert.ok(homeHtmlEn.includes('Where do you stand on Google compared to your neighbors?'));
  assert.ok(homeHtmlEn.includes('Manage cookies'));

  // GoogleProfileShowcase moved off HomePage onto /gestion-fiche-google
  assert.ok(homeHtmlFr.includes('data-home-section="trades"'));
  const gbpHtmlFr = renderToString(
    React.createElement(App, { initialPath: '/gestion-fiche-google', initialLanguage: 'fr' })
  );
  assert.ok(gbpHtmlFr.includes('role="tablist"'));

  // HomePage FAQ (price, trial end, kept number, approval, nLPD data protection)
  for (const faqId of [
    'temps-demarrer',
    'changer-numero',
    'ton-des-reponses',
    'premier-sur-google',
    'fin-essai',
    'hebergement-donnees',
  ]) {
    assert.ok(
      homeHtmlFr.includes(`data-testid="home-faq-item-${faqId}"`),
      `Missing homepage FAQ item ${faqId}`
    );
  }

  // CRO verification on /lancement (FR, DE, EN)
  const launchHtmlFr = renderToString(
    React.createElement(App, { initialPath: '/lancement', initialLanguage: 'fr' })
  );
  const stepsIdx = launchHtmlFr.indexOf('Vos 30 jours gratuits, comment ça se passe ?');
  const formIdx = launchHtmlFr.indexOf('<form');
  assert.ok(stepsIdx > 0 && formIdx > stepsIdx);
  assert.ok(launchHtmlFr.includes('Offre réservée aux 5 premiers commerces suisses'));
  assert.ok(!launchHtmlFr.includes('Il reste 5 places'));
  assert.ok(!launchHtmlFr.includes('5 / 5'));
  assert.ok(launchHtmlFr.includes('Vous gardez votre numéro de téléphone actuel.'));
  assert.ok(launchHtmlFr.includes('Remplissez ces quelques champs'));
  assert.ok(!launchHtmlFr.includes('Remplissez ces 4 champs'));
  assert.ok(!launchHtmlFr.includes('id="launch-canton"'));
  assert.ok(launchHtmlFr.includes('id="launch-tel"'));

  const launchHtmlDe = renderToString(
    React.createElement(App, { initialPath: '/lancement', initialLanguage: 'de' })
  );
  assert.ok(launchHtmlDe.includes('Angebot für die ersten 5 Schweizer Geschäfte'));
  assert.ok(!launchHtmlDe.includes('5 / 5'));

  const launchHtmlEn = renderToString(
    React.createElement(App, { initialPath: '/lancement', initialLanguage: 'en' })
  );
  assert.ok(launchHtmlEn.includes('Offer reserved for the first 5 Swiss shops'));
  assert.ok(!launchHtmlEn.includes('5 / 5'));

  // CRO verification on /tarifs (single 30-day free trial shown; direct Stripe checkout hidden while links stay in code)
  const pricingHtmlFr = renderToString(
    React.createElement(App, { initialPath: '/tarifs', initialLanguage: 'fr' })
  );
  const pricingFrDecoded = normalizeEntities(pricingHtmlFr);
  assert.ok(pricingHtmlFr.includes('Essayer 30 jours gratuitement'));
  assert.ok(pricingHtmlFr.includes('Être visible et répondre à vos avis'));
  assert.ok(pricingHtmlFr.includes('Tout Essentiel, et chaque appel manqué reçoit un SMS'));
  assert.ok(pricingHtmlFr.includes('0,80 CHF par jour'));
  assert.ok(pricingHtmlFr.includes('data-testid="pricing-trial-end-note"'));
  assert.ok(
    pricingFrDecoded.includes(
      "Au bout de 30 jours, tout s'arrête. Si Komero vous a servi, nous vous envoyons un lien pour continuer. Sinon, vous n'avez rien à faire."
    )
  );
  assert.ok(pricingHtmlFr.includes('data-testid="pricing-france-site"'));
  assert.ok(pricingHtmlFr.includes('https://www.komero.fr/tarifs'));
  assert.ok(!pricingFrDecoded.includes('Déjà décidé ? Souscrire directement'));
  assert.ok(!pricingFrDecoded.includes('Déjà décidé ? Payer directement'));
  assert.ok(!pricingHtmlFr.includes('id="cgv-consent-direct"'));
  assert.ok(!pricingHtmlFr.includes('Souscrire Essentiel (24 CHF/mois)'));
  assert.ok(!pricingHtmlFr.includes('Souscrire Premium (59 CHF/mois)'));
  assert.ok(!pricingHtmlFr.includes('https://buy.stripe.com/dRm28s8ym6VK3Na31x6Ri0g'));
  assert.ok(!pricingHtmlFr.includes('https://buy.stripe.com/fZu28s4i67ZObfC9pV6Ri0h'));
});

test('every prerendered route renders exactly one H1 across FR, DE, and EN, and homepage renders the CRO H1', () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    for (const entry of PRERENDER_ROUTES) {
      const html = renderToString(
        React.createElement(App, {
          initialPath: entry.routePath,
          initialLanguage: lang,
        })
      );
      const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
      assert.equal(
        h1Matches.length,
        1,
        `Expected exactly 1 <h1> on [${lang}] ${entry.urlPath}, found ${h1Matches.length}`
      );
      const plainH1 = h1Matches[0][1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      assert.ok(plainH1.length >= 8, `Empty/short rendered H1 on [${lang}] ${entry.urlPath}: "${plainH1}"`);

      if (lang === 'fr' && entry.routePath === '/') {
        assert.equal(
          plainH1,
          'Avis Google, posts, appels manqués : ne laissez plus vos clients partir en face.'
        );
      }
      if (lang === 'de' && entry.routePath === '/') {
        assert.equal(
          plainH1,
          'Google-Bewertungen, Beiträge, verpasste Anrufe: Verlieren Sie keine Kunden mehr an die Konkurrenz.'
        );
      }
      if (lang === 'en' && entry.routePath === '/') {
        assert.equal(
          plainH1,
          'Google reviews, posts, missed calls: stop losing customers to the shop across the street.'
        );
      }
      if (lang === 'fr' && entry.routePath === '/gestion-fiche-google') {
        assert.equal(plainH1, 'Votre fiche Google à jour, jours fériés suisses compris');
      }
      if (lang === 'fr' && entry.routePath === '/avis-google-ia') {
        assert.equal(
          plainH1,
          'Réponses aux avis Google, en français, en allemand ou en anglais'
        );
      }
      if (entry.routePath === '/blog') {
        assert.equal(
          plainH1,
          'Blog Komero : avis Google et visibilité locale en Suisse romande'
        );
      }
    }
  }
});

test('blog index has hreflang and all 7 Romandie articles emit Person author Article + H1 BreadcrumbList + conditional FAQPage JSON-LD, matching DD/MM/YYYY dates, and zero hreflang', () => {
  const blogIndexHead = buildRouteHeadTags('/blog', 'fr');
  assert.ok(blogIndexHead.includes('<link rel="canonical" href="https://www.komero.ch/blog" />'));
  assert.ok(blogIndexHead.includes('<link rel="alternate" hreflang="fr-FR" href="https://www.komero.fr/blog" />'));
  assert.ok(blogIndexHead.includes('<link rel="alternate" hreflang="fr-CH" href="https://www.komero.ch/blog" />'));
  assert.ok(blogIndexHead.includes('<link rel="alternate" hreflang="x-default" href="https://www.komero.fr/blog" />'));
  assert.ok(!blogIndexHead.includes('"@type":"Article"'));
  assert.ok(!blogIndexHead.includes('"@type":"FAQPage"'));

  assert.equal(BLOG_ARTICLES.length, 7);
  const expectedDates = [
    '2026-12-28',
    '2026-12-20T09:00:00+01:00',
    '2026-12-20T09:00:00+01:00',
    '2026-12-20T09:00:00+01:00',
    '2026-12-19',
    '2026-12-19',
    '2026-12-19',
  ];
  assert.deepEqual(
    BLOG_ARTICLES.map((item) => item.datePublished),
    expectedDates
  );

  const isoDatePattern = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2}))?$/;
  const validRoutes = new Set(Object.keys(PAGE_SEO));

  for (const article of BLOG_ARTICLES) {
    assert.ok(article.seoTitle.length <= 70);
    assert.ok(article.seoDescription.length <= 155);
    assert.equal(getPageOgType(article.path), 'article');
    assert.equal(getPageOgImage(article.path), `https://www.komero.ch${article.headerImage.src}`);

    const head = buildRouteHeadTags(article.path, 'fr');
    assert.ok(head.includes(`<link rel="canonical" href="https://www.komero.ch${article.path}" />`));
    assert.ok(!head.includes('hreflang='), `Blog article ${article.path} must not emit hreflang`);
    assert.ok(head.includes('<meta property="og:type" content="article" />'));
    assert.ok(
      head.includes(`<meta property="og:image" content="https://www.komero.ch${article.headerImage.src}" />`)
    );
    assert.ok(
      head.includes(`<meta name="twitter:image" content="https://www.komero.ch${article.headerImage.src}" />`)
    );
    assert.ok(head.includes('"@type":"Article"'));

    const jsonLdBlocks = [
      ...head.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
    ].map((m) => JSON.parse(m[1]) as Record<string, unknown>);

    const faqSchema = jsonLdBlocks.find((item) => item['@type'] === 'FAQPage') as
      | {
          '@type': string;
          mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
        }
      | undefined;

    if (article.faq && article.faq.length > 0) {
      assert.ok(faqSchema, `Expected FAQPage JSON-LD on ${article.path}`);
      assert.equal(faqSchema.mainEntity.length, article.faq.length);
      article.faq.forEach((item, idx) => {
        assert.equal(faqSchema.mainEntity[idx].name, item.question);
        assert.equal(faqSchema.mainEntity[idx].acceptedAnswer.text, item.answer);
      });
    } else {
      assert.equal(faqSchema, undefined, `Unexpected FAQPage JSON-LD on ${article.path}`);
    }

    const articleJsonLd = buildArticleJsonLd(article.path) as {
      '@type': string;
      headline: string;
      description: string;
      image: string;
      datePublished: string;
      dateModified: string;
      author: { '@type': string; name: string };
      publisher: { '@type': string; name: string };
    };
    assert.equal(articleJsonLd['@type'], 'Article');
    assert.equal(articleJsonLd.headline, article.h1);
    assert.equal(articleJsonLd.description, article.seoDescription);
    assert.equal(articleJsonLd.image, `https://www.komero.ch${article.headerImage.src}`);
    assert.match(articleJsonLd.datePublished, isoDatePattern);
    assert.match(articleJsonLd.dateModified, isoDatePattern);
    assert.equal(articleJsonLd.datePublished, article.datePublished);
    assert.equal(articleJsonLd.dateModified, article.dateModified);
    assert.equal(articleJsonLd.author['@type'], 'Person');
    assert.equal(articleJsonLd.author.name, 'Olivier Pasquier');
    assert.equal(articleJsonLd.publisher['@type'], 'Organization');
    assert.equal(articleJsonLd.publisher.name, 'Komero');

    const crumb = buildBreadcrumbJsonLd(article.path, 'fr') as {
      itemListElement: Array<{ position: number; name: string; item: string }>;
    };
    assert.equal(crumb.itemListElement.length, 3);
    assert.equal(crumb.itemListElement[0].name, 'Accueil');
    assert.equal(crumb.itemListElement[1].name, 'Blog');
    assert.equal(crumb.itemListElement[1].item, 'https://www.komero.ch/blog');
    assert.equal(crumb.itemListElement[2].name, article.h1);
    assert.equal(crumb.itemListElement[2].item, `https://www.komero.ch${article.path}`);

    const html = renderToString(
      React.createElement(App, { initialPath: article.path, initialLanguage: 'fr' })
    );
    const plainHtml = html
      .replace(/<[^>]+>/g, ' ')
      .replace(/&#x27;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ');
    assert.ok(html.includes(article.h1));
    assert.ok(plainHtml.includes('Par Olivier Pasquier'), `Missing visible author on ${article.path}`);
    assert.ok(
      plainHtml.includes(`Publié le ${formatIsoDateToFrNumeric(article.datePublished)}`),
      `Missing visible Publié le date on ${article.path}`
    );
    assert.ok(
      plainHtml.includes(`Mis à jour le ${formatIsoDateToFrNumeric(article.dateModified)}`),
      `Missing visible Mis à jour le date on ${article.path}`
    );
    if (article.transparencyNotice) {
      assert.ok(
        plainHtml.includes(article.transparencyNotice),
        `Missing transparency notice on ${article.path}`
      );
    }
    if (article.faq && article.faq.length > 0) {
      for (const faqItem of article.faq) {
        assert.ok(plainHtml.includes(faqItem.question), `Missing FAQ question on ${article.path}`);
        assert.ok(plainHtml.includes(faqItem.answer), `Missing FAQ answer on ${article.path}`);
      }
    }
    assert.ok(html.includes('30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire'));
    assert.ok(html.includes('href="/lancement"'));
    assert.ok(html.includes('href="/tarifs"'));
    assert.ok(html.includes('À lire aussi'));

    const hasInlineImage = article.sections.some((section) => Boolean(section.inlineImage));
    if (hasInlineImage) {
      assert.ok(html.includes('exemple illustratif, valeurs fictives'));
    }
    assert.ok(!html.includes('commerce-geneve-vitrine-ferme.jpg'));
    assert.ok(!html.includes('commerce-lausanne-comptoir.jpg'));
    assert.ok(!html.includes('commerce-fribourg-vitrine-bilingue.jpg'));
    assert.ok(!/lorem/i.test(html));

    // Verify no caption uses the word "photo"
    const figcaptions = [...html.matchAll(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/gi)].map(
      (m) => m[1]
    );
    assert.equal(figcaptions.length, hasInlineImage ? 2 : 1);
    for (const caption of figcaptions) {
      assert.ok(!/\bphoto\b/i.test(caption), `Caption must not contain "photo": ${caption}`);
    }

    // Verify 3 distinct related articles are linked in "À lire aussi"
    const relatedArticles = getRelatedBlogArticles(article.path);
    assert.equal(relatedArticles.length, 3);
    assert.equal(new Set(relatedArticles.map((item) => item.path)).size, 3);
    for (const related of relatedArticles) {
      assert.notEqual(related.path, article.path);
      assert.ok(
        html.includes(`href="${related.path}"`),
        `Missing related article link ${related.path} on ${article.path}`
      );
    }

    // Verify all internal links inside <article> point to valid routes
    const articleHtml = html.match(/<article\b[\s\S]*?<\/article>/i)?.[0] ?? '';
    const internalHrefs = [...articleHtml.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
    for (const href of internalHrefs) {
      assert.ok(validRoutes.has(href), `Broken internal link "${href}" inside ${article.path}`);
    }
  }
});

test('internal linking adds Nos derniers guides on /, 3 related links per blog article, Nos guides pratiques on /metiers/*, and Blog in footer everywhere', () => {
  // 1) Home page: "Nos derniers guides" section before footer with 3 specific blog cards + "Voir tous les articles" -> /blog
  const homeHtml = renderToString(
    React.createElement(App, { initialPath: '/', initialLanguage: 'fr' })
  );
  const guidesIndex = homeHtml.indexOf('Nos derniers guides');
  const footerIndex = homeHtml.indexOf('<footer');
  assert.ok(guidesIndex > 0, 'Missing "Nos derniers guides" section on homepage');
  assert.ok(footerIndex > guidesIndex, '"Nos derniers guides" must appear before <footer>');
  assert.ok(homeHtml.includes('Voir tous les articles'));
  assert.ok(homeHtml.includes('href="/blog"'));
  assert.ok(homeHtml.includes('href="/blog/referencement-google-maps-lausanne"'));
  assert.ok(homeHtml.includes('href="/blog/avis-google-valais-commerces-bilingues"'));
  assert.ok(homeHtml.includes('href="/blog/recolter-avis-google-suisse-romande"'));

  // 2) Every /metiers/* page: "Nos guides pratiques" linking to /blog
  for (const industryPath of INDUSTRY_ROUTE_PATHS) {
    const html = renderToString(
      React.createElement(App, { initialPath: industryPath, initialLanguage: 'fr' })
    );
    assert.ok(
      html.includes('Nos guides pratiques'),
      `Missing "Nos guides pratiques" link on ${industryPath}`
    );
    const guidesLinkMatch = html.match(/<a[^>]*href="\/blog"[^>]*>[\s\S]*?Nos guides pratiques[\s\S]*?<\/a>/);
    assert.ok(guidesLinkMatch, `Expected <a href="/blog">Nos guides pratiques</a> on ${industryPath}`);
  }

  // 3) Footer on every prerendered route contains a real <a href="/blog">Blog</a> link
  for (const entry of PRERENDER_ROUTES) {
    const html = renderToString(
      React.createElement(App, { initialPath: entry.routePath, initialLanguage: 'fr' })
    );
    const footerHtml = html.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0] ?? '';
    assert.ok(
      /<a[^>]*href="\/blog"[^>]*>Blog<\/a>/.test(footerHtml),
      `Missing footer <a href="/blog">Blog</a> link on ${entry.urlPath}`
    );
  }
});

test('public/sitemap.xml, public/llms.txt, public/robots.txt, and vercel.json match https://www.komero.ch SEO requirements', () => {
  const rootDir = process.cwd();
  const sitemapXml = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(rootDir, 'public/llms.txt'), 'utf8');
  const robotsTxt = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf8');
  const vercelJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8')) as {
    redirects: Array<{ source: string; destination: string; statusCode?: number; permanent?: boolean }>;
    headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }>;
    rewrites: Array<{ source: string; destination: string }>;
  };

  assert.ok(sitemapXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(sitemapXml.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'));
  assert.ok(!sitemapXml.includes('https://komero.ch'));

  const expectedSitemapUrls = [
    'https://www.komero.ch/',
    'https://www.komero.ch/lancement',
    'https://www.komero.ch/tarifs',
    'https://www.komero.ch/gestion-fiche-google',
    'https://www.komero.ch/avis-google-ia',
    'https://www.komero.ch/reseaux-sociaux',
    'https://www.komero.ch/repondeur-sms-whatsapp',
    'https://www.komero.ch/campagnes-sms-flash',
    'https://www.komero.ch/veille-concurrence',
    'https://www.komero.ch/metiers/boulangerie-patisserie',
    'https://www.komero.ch/metiers/salon-coiffure-beaute',
    'https://www.komero.ch/metiers/restaurant-cafe',
    'https://www.komero.ch/metiers/caviste-epicerie-fine',
    'https://www.komero.ch/metiers/boutique-independante',
    'https://www.komero.ch/qui-sommes-nous',
    'https://www.komero.ch/contact',
    'https://www.komero.ch/blog',
    'https://www.komero.ch/blog/jours-feries-vaud-lausanne-horaires-google',
    'https://www.komero.ch/blog/referencement-google-maps-lausanne',
    'https://www.komero.ch/blog/avis-google-valais-commerces-bilingues',
    'https://www.komero.ch/blog/recolter-avis-google-suisse-romande',
    'https://www.komero.ch/blog/jours-feries-geneve-horaires-google',
    'https://www.komero.ch/blog/repondre-avis-google-lausanne',
    'https://www.komero.ch/blog/commerce-fribourg-francais-allemand',
  ];

  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const translatedUrls = (['de', 'en'] as const).flatMap((lang) =>
    expectedSitemapUrls
      .map((url) => normalizeRoutePath(new URL(url).pathname))
      .filter((route) => !isBlogRoutePath(route))
      .map((route) => getCanonicalUrl(route, lang))
  );
  assert.equal(translatedUrls.length, 32);
  assert.deepEqual(locMatches, [...expectedSitemapUrls, ...translatedUrls]);
  assert.ok(!sitemapXml.includes('/mentions-legales'));
  assert.ok(!sitemapXml.includes('/cgv'));
  assert.ok(!sitemapXml.includes('/confidentialite'));
  assert.ok(!sitemapXml.includes('/roue-de-la-chance'));
  assert.ok(!sitemapXml.includes('/a-propos'));

  assert.ok(robotsTxt.includes('Sitemap: https://www.komero.ch/sitemap.xml'));
  assert.ok(!robotsTxt.includes('https://komero.ch'));
  assert.ok(!/Disallow:/i.test(robotsTxt));

  assert.ok(llmsTxt.includes('contact@komero.fr'));
  assert.ok(llmsTxt.includes('+33 7 68 49 66 26'));
  assert.ok(llmsTxt.includes('https://www.komero.ch/lancement'));
  assert.ok(llmsTxt.includes('https://www.komero.ch/qui-sommes-nous'));
  assert.ok(llmsTxt.includes('24 CHF / mois'));
  assert.ok(llmsTxt.includes('59 CHF / mois'));
  assert.ok(!/recherche IA/i.test(llmsTxt));
  assert.ok(!/19[,.]90|49[,.]90|39[,.]90|en annuel|2 mois offerts|info@komero|roue de la chance|roue de la fortune|\bRCS\b|https:\/\/komero\.ch/i.test(llmsTxt));

  // Verify index.html does NOT load Google Tag Manager before consent
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.ok(!indexHtml.includes('googletagmanager.com/gtm.js'));
  assert.ok(!indexHtml.includes('googletagmanager.com/ns.html'));

  // Verify replaced blog image exists at exact 1376x768 dimensions and its alt text has no stars
  const blogReviewArticle = BLOG_ARTICLES.find(
    (a) => a.path === '/blog/recolter-avis-google-suisse-romande'
  );
  assert.ok(blogReviewArticle);
  assert.ok(!/étoiles/i.test(blogReviewArticle.headerImage.alt));
  const imgBuf = fs.readFileSync(
    path.join(rootDir, 'public/images/blog/suisse-romande-recolter-avis.jpg')
  );
  let imgW = 0;
  let imgH = 0;
  for (let i = 2; i < imgBuf.length; ) {
    const marker = imgBuf.readUInt16BE(i);
    const len = imgBuf.readUInt16BE(i + 2);
    if (marker === 0xffc0 || marker === 0xffc2) {
      imgH = imgBuf.readUInt16BE(i + 5);
      imgW = imgBuf.readUInt16BE(i + 7);
      break;
    }
    i += 2 + len;
  }
  assert.equal(imgW, 1376);
  assert.equal(imgH, 768);

  assert.ok(
    vercelJson.redirects.some(
      (r) => r.destination === 'https://www.komero.ch/:path*' && r.permanent === true
    )
  );
  assert.ok(!JSON.stringify(vercelJson).includes('https://komero.ch'));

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

test('/de and /en URLs carry their own language, canonical, hreflang, and internal links', () => {
  assert.deepEqual(parseLocalizedPath('/de'), { path: '/', language: 'de' });
  assert.deepEqual(parseLocalizedPath('/en/tarifs/'), { path: '/tarifs', language: 'en' });
  assert.deepEqual(parseLocalizedPath('/tarifs'), { path: '/tarifs', language: 'fr' });
  assert.deepEqual(parseLocalizedPath('/demo'), { path: '/', language: 'fr' });
  assert.deepEqual(parseLocalizedPath('/de/blog'), { path: '/blog', language: 'fr' });
  assert.equal(localizeHref('/#audit-gratuit', 'de'), '/de#audit-gratuit');
  assert.equal(localizeHref('/contact?motif=audit#form', 'en'), '/en/contact?motif=audit#form');
  assert.equal(localizeHref('/blog', 'de'), '/blog');
  assert.equal(localizeHref('/tarifs', 'fr'), '/tarifs');
  assert.equal(localizeHref('https://www.komero.fr/', 'de'), 'https://www.komero.fr/');

  // 27 pages françaises + 19 (16 publiques et 3 légales) par langue traduite
  assert.equal(LOCALIZED_PRERENDER_ROUTES.length, 65);
  assert.equal(new Set(LOCALIZED_PRERENDER_ROUTES.map((entry) => entry.urlPath)).size, 65);

  for (const { urlPath, routePath, language } of LOCALIZED_PRERENDER_ROUTES) {
    assert.deepEqual(parseLocalizedPath(urlPath), { path: routePath, language });
    const head = buildRouteHeadTags(routePath, language);
    assert.ok(head.includes(`<link rel="canonical" href="https://www.komero.ch${urlPath}" />`));
    assert.ok(head.includes(`<meta property="og:url" content="https://www.komero.ch${urlPath}" />`));

    if (language === 'fr') continue;
    assert.equal(head.includes('hreflang="de-CH"'), !isLegalRoutePath(routePath));

    const html = renderToString(
      React.createElement(App, { initialPath: routePath, initialLanguage: language })
    );
    const internal = [...html.matchAll(/<a\b[^>]*href="(\/[^"]*)"[^>]*>/g)].filter(
      ([tag]) => !tag.includes('data-lang-option')
    );
    assert.ok(internal.length > 10);
    for (const [, href] of internal) {
      assert.ok(
        href.startsWith('/blog') || new RegExp(`^/${language}([/#?]|$)`).test(href),
        `Link ${href} leaves /${language} on ${urlPath}`
      );
    }
    for (const lang of SUPPORTED_LANGUAGES) {
      assert.ok(html.includes(`href="${getLocalizedPath(routePath, lang)}" hrefLang="${lang}-CH"`));
    }
  }
});

test('old ?lang= addresses redirect to /de and /en without looping, and never touch the blog', () => {
  const { redirects } = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'vercel.json'), 'utf8')
  ) as {
    redirects: Array<{ source: string; destination: string; has?: Array<{ key?: string; value: string }> }>;
  };
  const resolve = (pathname: string, lang: string) => {
    for (const rule of redirects) {
      if (!rule.has?.some((h) => h.key === 'lang' && h.value === lang)) continue;
      const match = new RegExp(`^${rule.source.replace(':path', '')}$`).exec(pathname);
      if (match) return rule.destination.replace(':path', match[1] ?? '');
    }
    return null;
  };
  assert.equal(resolve('/', 'de'), '/de');
  assert.equal(resolve('/tarifs', 'en'), '/en/tarifs');
  assert.equal(resolve('/metiers/restaurant-cafe', 'de'), '/de/metiers/restaurant-cafe');
  for (const stable of ['/de', '/en', '/de/tarifs', '/en/tarifs', '/blog']) {
    assert.equal(resolve(stable, 'de'), null);
    assert.equal(resolve(stable, 'en'), null);
  }
  assert.ok(BLOG_ARTICLE_PATHS.every((p) => isBlogRoutePath(p) && resolve(p, 'de') === null));
});

test('copy consistency: SMS FAQ + JSON-LD, bilan Google naming, 15 min demo, zero spot counters, and clean coiffure/restaurant pages in FR/DE/EN', () => {
  const decode = (html: string) =>
    html
      .replace(/&#x27;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');

  const expectedSmsAnswerFr =
    "Non, vous gardez le vôtre. Quand vous ne décrochez pas, votre ligne renvoie l'appel vers Komero et un SMS part avec votre texte. Nous activons ce renvoi d'appel avec vous à la mise en route, et vous pouvez le couper quand vous voulez.";

  // 1) SMS FAQ visible on /repondeur-sms-whatsapp and emitted in FAQPage JSON-LD (FR/DE/EN)
  for (const lang of SUPPORTED_LANGUAGES) {
    const smsHtml = decode(
      renderToString(
        React.createElement(App, {
          initialPath: '/repondeur-sms-whatsapp',
          initialLanguage: lang,
        })
      )
    );
    const smsHead = buildRouteHeadTags('/repondeur-sms-whatsapp', lang);
    assert.ok(
      smsHead.includes('"@type":"FAQPage"'),
      `Missing FAQPage JSON-LD on [${lang}] /repondeur-sms-whatsapp`
    );
    if (lang === 'fr') {
      assert.ok(smsHtml.includes('Dois-je changer de numéro ?'));
      assert.ok(smsHtml.includes(expectedSmsAnswerFr));
      assert.ok(smsHead.includes(expectedSmsAnswerFr));
    } else if (lang === 'de') {
      assert.ok(smsHtml.includes('Muss ich meine Nummer wechseln?'));
      assert.ok(smsHtml.includes('Rufumleitung'));
    } else {
      assert.ok(smsHtml.includes('Do I need to change my phone number?'));
      assert.ok(smsHtml.includes('call forwarding'));
    }
  }

  // 2) /tarifs single trial & French link across DE and EN too
  for (const lang of ['de', 'en'] as const) {
    const pricingHtml = decode(
      renderToString(
        React.createElement(App, { initialPath: '/tarifs', initialLanguage: lang })
      )
    );
    assert.ok(pricingHtml.includes('data-testid="pricing-trial-end-note"'));
    assert.ok(pricingHtml.includes('data-testid="pricing-france-site"'));
    assert.ok(!pricingHtml.includes('id="cgv-consent-direct"'));
    assert.ok(!pricingHtml.includes('https://buy.stripe.com/'));
  }

  // 3) Single name ("bilan Google") and single duration ("15 minutes" / "15 min") on /contact & llms.txt
  for (const lang of SUPPORTED_LANGUAGES) {
    const contactHtml = decode(
      renderToString(
        React.createElement(App, { initialPath: '/contact', initialLanguage: lang })
      )
    );
    // « Radar Quartier » est le nom français du bilan gratuit, pas celui du DE ni de l’EN.
    assert.equal(/Radar Quartier/i.test(contactHtml), lang === 'fr', `Radar Quartier naming on [${lang}] /contact`);
    assert.ok(!/\b5\s*min\b|\b5\s*minutes\b|\b5\s*Minuten\b/i.test(contactHtml));
    assert.ok(/15\s*(min|minutes|Minuten|Min\.)/i.test(contactHtml));
  }
  const llmsTxt = fs.readFileSync(path.join(process.cwd(), 'public/llms.txt'), 'utf8');
  assert.ok(!/Radar Quartier/i.test(llmsTxt));
  assert.ok(!/\b5\s*minutes/i.test(llmsTxt));
  assert.ok(llmsTxt.includes('Bilan Google gratuit'));
  assert.ok(llmsTxt.includes('15 minutes'));

  // 4) Zero remaining spot counters on /blog and blog articles
  const blogIndexHtml = decode(
    renderToString(React.createElement(App, { initialPath: '/blog', initialLanguage: 'fr' }))
  );
  assert.ok(blogIndexHtml.includes('Offre réservée aux 5 premiers commerces suisses'));
  assert.ok(!/Il reste \d+ place/i.test(blogIndexHtml));
  for (const article of BLOG_ARTICLES) {
    const html = decode(
      renderToString(React.createElement(App, { initialPath: article.path, initialLanguage: 'fr' }))
    );
    assert.ok(html.includes('30 jours offerts aux 5 premiers commerces suisses'));
    assert.ok(!/Il reste \d+ place/i.test(html));
  }

  // 5) All 5 rewritten industry pages: no jargon, counter QR code, validation vs automatic SMS, <= 150 recipients
  const forbiddenIndustryTerms = [
    /Starter Pack/i,
    /\bPWA\b/,
    /zéro jargon/i,
    /\brush\b/i,
    /\b15\s*s\b/i,
    /15\s*Sek\./i,
    /SEO local/i,
    /opt-in|opted-in/i,
    /\bVIP\b/i,
    /en 10 minutes|10 Minuten|10-minute|10-minütigen/i,
    /calibr[ée]|calibrated/i,
    /ChatGPT/i,
    /Radar Quartier/i,
  ];
  const allIndustryPaths = [
    '/metiers/salon-coiffure-beaute',
    '/metiers/restaurant-cafe',
    '/metiers/boulangerie-patisserie',
    '/metiers/caviste-epicerie-fine',
    '/metiers/boutique-independante',
  ] as const;
  for (const industryPath of allIndustryPaths) {
    for (const lang of SUPPORTED_LANGUAGES) {
      const html = decode(
        renderToString(
          React.createElement(App, { initialPath: industryPath, initialLanguage: lang })
        )
      );
      const visibleText = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      for (const pattern of forbiddenIndustryTerms) {
        assert.ok(
          !pattern.test(visibleText),
          `Forbidden term ${pattern} found on [${lang}] ${industryPath}`
        );
      }
      // Ensure no SMS recipient list example exceeds 150 recipients
      for (const match of visibleText.matchAll(/\b(\d{3,})\s*(clients?\s+inscrits?|clientes?\s+inscrites?|angemeldete\s+Kund|eingetragene\s+Kund|subscribed\s+customers?)/gi)) {
        const count = Number(match[1]);
        assert.ok(
          count <= 150,
          `Recipient count ${count} exceeds 150 on [${lang}] ${industryPath}`
        );
      }
      if (lang === 'fr') {
        assert.ok(visibleText.includes('QR code à poser au comptoir, offert'));
        assert.ok(visibleText.includes('Exemple'));
        assert.ok(visibleText.includes('24 CHF'));
        assert.ok(visibleText.includes('59 CHF'));
        assert.ok(/relisez|validez/i.test(visibleText));
        assert.ok(/SMS d'appel manqué|appel manqué/i.test(visibleText));
      } else if (lang === 'de') {
        assert.ok(visibleText.includes('QR-Code für die Theke, gratis'));
        assert.ok(visibleText.includes('Beispiel'));
        assert.ok(visibleText.includes('24 CHF'));
        assert.ok(visibleText.includes('59 CHF'));
      } else {
        assert.ok(visibleText.includes('free counter QR code'));
        assert.ok(visibleText.includes('Example'));
        assert.ok(visibleText.includes('24 CHF'));
        assert.ok(visibleText.includes('59 CHF'));
      }
    }
  }
});

test('Starter Pack is absent from all visible copy, head tags, JSON-LD, and llms.txt outside blog (including /cgv); GSM-7 and PWA are absent on /tarifs and /repondeur-sms-whatsapp', () => {
  const decode = (html: string) =>
    html
      .replace(/&#x27;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');

  for (const { urlPath, routePath, language } of LOCALIZED_PRERENDER_ROUTES) {
    const isExempt = isBlogRoutePath(routePath);
    const head = buildRouteHeadTags(routePath, language);
    const html = decode(
      renderToString(
        React.createElement(App, { initialPath: routePath, initialLanguage: language })
      )
    );
    const visibleText = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

    if (!isExempt) {
      assert.ok(
        !/Starter[\s-]*Pack/i.test(visibleText),
        `Unexpected visible "Starter Pack" on [${language}] ${urlPath}`
      );
      assert.ok(
        !/Starter[\s-]*Pack/i.test(head),
        `Unexpected head/JSON-LD "Starter Pack" on [${language}] ${urlPath}`
      );
    }

    if (routePath === '/tarifs' || routePath === '/repondeur-sms-whatsapp') {
      assert.ok(
        !/GSM[\s-]*7|\bPWA\b/i.test(visibleText),
        `Unexpected GSM-7 or PWA on [${language}] ${urlPath}`
      );
    }

    if (routePath === '/tarifs') {
      if (language === 'fr') {
        assert.ok(visibleText.includes('QR code à poser au comptoir, offert'));
        assert.ok(visibleText.includes('sur ordinateur et sur téléphone'));
      } else if (language === 'de') {
        assert.ok(visibleText.includes('QR-Code für die Theke, gratis'));
        assert.ok(visibleText.includes('auf Computer und Smartphone'));
      } else {
        assert.ok(visibleText.includes('Free counter QR code'));
        assert.ok(visibleText.includes('on computer and phone'));
      }
    }
  }

  const llmsTxt = fs.readFileSync(path.join(process.cwd(), 'public/llms.txt'), 'utf8');
  assert.ok(!/Starter[\s-]*Pack/i.test(llmsTxt));
  assert.ok(!/\bPWA\b/i.test(llmsTxt));
  assert.ok(llmsTxt.includes('QR code à poser au comptoir, offert'));
  assert.ok(llmsTxt.includes('sur ordinateur et sur téléphone'));
});

test('CGV Articles 2 & 3 and /campagnes-sms-flash copy meet trilingual accuracy and tone requirements', () => {
  const decode = (html: string) =>
    html
      .replace(/&#x27;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');

  // 1) /cgv in FR, DE, EN
  for (const lang of SUPPORTED_LANGUAGES) {
    const cgvHtml = decode(
      renderToString(React.createElement(App, { initialPath: '/cgv', initialLanguage: lang }))
    );
    const cgvText = cgvHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

    assert.ok(!/Starter[\s-]*Pack/i.test(cgvText), `Starter Pack found on [${lang}] /cgv`);
    assert.ok(cgvText.includes('24 CHF') && cgvText.includes('59 CHF'));

    if (lang === 'fr') {
      assert.ok(cgvText.includes('QR code à imprimer et à poser au comptoir, offert'));
      assert.ok(cgvText.includes('QR code de comptoir offert'));
      assert.ok(
        cgvText.includes(
          "Lorsque le Client choisit de continuer, Komero lui envoie un lien de paiement. L'abonnement démarre le jour où le Client valide ce paiement, sans nouvelle période d'essai : le prix est prélevé ce jour-là, puis chaque mois."
        )
      );
      assert.ok(!/souscription directe/i.test(cgvText));
      assert.ok(!/14 jours/i.test(cgvText));
    } else if (lang === 'de') {
      assert.ok(cgvText.includes('QR-Code zum Ausdrucken und Aufstellen an der Theke, gratis'));
      assert.ok(cgvText.includes('gratis Theken-QR-Code'));
      assert.ok(cgvText.includes('Zahlungslink'));
      assert.ok(!/14 Tagen/i.test(cgvText));
    } else {
      assert.ok(cgvText.includes('free printable QR code to place on your counter'));
      assert.ok(cgvText.includes('free counter QR code'));
      assert.ok(cgvText.includes('payment link'));
      assert.ok(!/14-day/i.test(cgvText));
    }
  }

  // 2) /campagnes-sms-flash in FR, DE, EN
  const forbiddenSmsFlashTerms = [
    /\brush\b/i,
    /calibr[ée]|calibrated/i,
    /opt-in|opted-in/i,
    /\bVIP\b/i,
    /en 10 minutes|10 Minuten|10 minutes|10-minute/i,
    /Lectures estimées|Passages estimés|Geschätzte Leser|Geschätzte Besuche|Estimated reads|Estimated visits/i,
    /~\s*\d{2,3}/,
    /\+34\s+clients/i,
    /\b(240|245|165|310)\b/,
  ];

  for (const lang of SUPPORTED_LANGUAGES) {
    const html = decode(
      renderToString(
        React.createElement(App, { initialPath: '/campagnes-sms-flash', initialLanguage: lang })
      )
    );
    const visibleText = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const head = buildRouteHeadTags('/campagnes-sms-flash', lang);

    for (const pattern of forbiddenSmsFlashTerms) {
      assert.ok(
        !pattern.test(visibleText),
        `Forbidden term ${pattern} found on [${lang}] /campagnes-sms-flash`
      );
      assert.ok(
        !pattern.test(head),
        `Forbidden term ${pattern} found in head on [${lang}] /campagnes-sms-flash`
      );
    }

    if (lang === 'fr') {
      assert.ok(visibleText.includes('150 SMS par mois inclus, sans dépassement facturé'));
      assert.ok(visibleText.includes('mention STOP comprise'));
      assert.ok(visibleText.includes('120 clients inscrits'));
      assert.ok(visibleText.includes('Exemple'));
    } else if (lang === 'de') {
      assert.ok(visibleText.includes('150 SMS pro Monat inklusive, ohne Zusatzkosten'));
      assert.ok(visibleText.includes('STOP-Hinweis inbegriffen'));
      assert.ok(visibleText.includes('120 angemeldete Kunden'));
      assert.ok(visibleText.includes('Beispiel'));
    } else {
      assert.ok(visibleText.includes('150 SMS per month included, no extra charges'));
      assert.ok(visibleText.includes('STOP notice included'));
      assert.ok(visibleText.includes('120 subscribed customers'));
      assert.ok(visibleText.includes('Example'));
    }
  }
});



