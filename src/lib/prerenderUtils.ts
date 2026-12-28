import { SUPPORTED_LANGUAGES, type Language } from '../config/siteConfig';
import { getBlogArticle, isBlogArticlePath } from '../data/blogArticles';
import { getPricingFaq, getSmsResponderFaq } from '../data/komeroContent';
import { getIndustryFaq, isIndustryRoutePath } from '../i18n/industryTranslations';
import {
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
  type RoutePath,
} from './seo';

export interface PrerenderRouteEntry {
  /** Public URL path generated as a static HTML entry inside dist/ */
  urlPath: string;
  /** Internal canonical RoutePath rendered by React App */
  routePath: RoutePath;
}

/**
 * Exhaustive list of public routes pre-rendered at build time into static HTML files
 * so Googlebot, Bing, ChatGPT, Perplexity, and Claude receive full SSR HTML + SEO tags.
 */
export const PRERENDER_ROUTES: readonly PrerenderRouteEntry[] = [
  { urlPath: '/', routePath: '/' },
  { urlPath: '/gestion-fiche-google', routePath: '/gestion-fiche-google' },
  { urlPath: '/avis-google-ia', routePath: '/avis-google-ia' },
  { urlPath: '/reseaux-sociaux', routePath: '/reseaux-sociaux' },
  { urlPath: '/repondeur-sms-whatsapp', routePath: '/repondeur-sms-whatsapp' },
  { urlPath: '/campagnes-sms-flash', routePath: '/campagnes-sms-flash' },
  { urlPath: '/veille-concurrence', routePath: '/veille-concurrence' },
  { urlPath: '/metiers/boulangerie-patisserie', routePath: '/metiers/boulangerie-patisserie' },
  { urlPath: '/metiers/salon-coiffure-beaute', routePath: '/metiers/salon-coiffure-beaute' },
  { urlPath: '/metiers/restaurant-cafe', routePath: '/metiers/restaurant-cafe' },
  { urlPath: '/metiers/caviste-epicerie-fine', routePath: '/metiers/caviste-epicerie-fine' },
  { urlPath: '/metiers/boutique-independante', routePath: '/metiers/boutique-independante' },
  { urlPath: '/tarifs', routePath: '/tarifs' },
  { urlPath: '/lancement', routePath: '/lancement' },
  { urlPath: '/blog', routePath: '/blog' },
  {
    urlPath: '/blog/jours-feries-vaud-lausanne-horaires-google',
    routePath: '/blog/jours-feries-vaud-lausanne-horaires-google',
  },
  {
    urlPath: '/blog/referencement-google-maps-lausanne',
    routePath: '/blog/referencement-google-maps-lausanne',
  },
  {
    urlPath: '/blog/avis-google-valais-commerces-bilingues',
    routePath: '/blog/avis-google-valais-commerces-bilingues',
  },
  {
    urlPath: '/blog/recolter-avis-google-suisse-romande',
    routePath: '/blog/recolter-avis-google-suisse-romande',
  },
  {
    urlPath: '/blog/jours-feries-geneve-horaires-google',
    routePath: '/blog/jours-feries-geneve-horaires-google',
  },
  {
    urlPath: '/blog/repondre-avis-google-lausanne',
    routePath: '/blog/repondre-avis-google-lausanne',
  },
  {
    urlPath: '/blog/commerce-fribourg-francais-allemand',
    routePath: '/blog/commerce-fribourg-francais-allemand',
  },
  { urlPath: '/qui-sommes-nous', routePath: '/qui-sommes-nous' },
  { urlPath: '/contact', routePath: '/contact' },
  { urlPath: '/mentions-legales', routePath: '/mentions-legales' },
  { urlPath: '/cgv', routePath: '/cgv' },
  { urlPath: '/confidentialite', routePath: '/confidentialite' },
];

export interface LocalizedPrerenderEntry extends PrerenderRouteEntry {
  language: Language;
}

/** Toutes les pages générées : le français, puis /de/... et /en/... (le blog reste en français). */
export const LOCALIZED_PRERENDER_ROUTES: readonly LocalizedPrerenderEntry[] =
  SUPPORTED_LANGUAGES.flatMap((language) =>
    PRERENDER_ROUTES.filter(
      ({ routePath }) => language === 'fr' || !isBlogRoutePath(routePath)
    ).map(({ routePath }) => ({
      urlPath: getLocalizedPath(routePath, language),
      routePath,
      language,
    }))
  );

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildRouteHeadTags(
  routePath: RoutePath,
  lang: Language = 'fr'
): string {
  const meta = getPageSeo(routePath, lang);
  const canonicalUrl = getCanonicalUrl(routePath, lang);
  const hreflangAlternates = getHreflangAlternates(routePath);
  const ogImageUrl = getPageOgImage(routePath);
  const ogType = getPageOgType(routePath);
  const ogLocale = lang === 'de' ? 'de_CH' : lang === 'en' ? 'en_CH' : 'fr_CH';
  const blogArticle = isBlogArticlePath(routePath) ? getBlogArticle(routePath) : null;

  const jsonLdScripts: Array<{ id: string; payload: Record<string, unknown> }> = [
    { id: 'komero-ld-org', payload: buildOrganizationJsonLd() },
  ];

  if (routePath !== '/') {
    jsonLdScripts.push({
      id: 'komero-ld-breadcrumb',
      payload: buildBreadcrumbJsonLd(routePath, lang),
    });
  }

  if (routePath === '/' || routePath === '/tarifs') {
    jsonLdScripts.push({
      id: 'komero-ld-software',
      payload: buildSoftwareApplicationJsonLd(lang),
    });
  }

  if (routePath === '/tarifs') {
    jsonLdScripts.push({
      id: 'komero-ld-faq',
      payload: buildFaqPageJsonLd(getPricingFaq(lang)),
    });
  } else if (routePath === '/repondeur-sms-whatsapp' || routePath === '/repondeur-sms') {
    jsonLdScripts.push({
      id: 'komero-ld-faq',
      payload: buildFaqPageJsonLd(getSmsResponderFaq(lang)),
    });
  } else if (isIndustryRoutePath(routePath)) {
    jsonLdScripts.push({
      id: 'komero-ld-faq',
      payload: buildFaqPageJsonLd(getIndustryFaq(routePath, lang)),
    });
  } else if (blogArticle?.faq && blogArticle.faq.length > 0) {
    jsonLdScripts.push({
      id: 'komero-ld-faq',
      payload: buildFaqPageJsonLd(blogArticle.faq),
    });
  }

  if (routePath === '/qui-sommes-nous') {
    jsonLdScripts.push({
      id: 'komero-ld-team',
      payload: buildTeamPersonsJsonLd(lang),
    });
  }

  if (isBlogArticlePath(routePath)) {
    jsonLdScripts.push({
      id: 'komero-ld-article',
      payload: buildArticleJsonLd(routePath),
    });
  }

  const lines = [
    `<title>${escapeHtmlAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(meta.keywords.join(', '))}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    ...hreflangAlternates.map(
      (alt) =>
        `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hrefLang)}" href="${escapeHtmlAttr(alt.href)}" />`
    ),
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="Komero" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    ...(blogArticle
      ? [
          `<meta property="article:published_time" content="${escapeHtmlAttr(blogArticle.datePublished)}" />`,
          `<meta property="article:modified_time" content="${escapeHtmlAttr(blogArticle.dateModified)}" />`,
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    ...jsonLdScripts.map(
      ({ id, payload }) =>
        `<script id="${id}" type="application/ld+json">${JSON.stringify(payload)}</script>`
    ),
  ];

  return lines.join('\n    ');
}

/**
 * Injects pre-rendered root HTML and route-specific SEO head tags into the Vite-built index.html template.
 */
export function injectPrerenderedPage(
  templateHtml: string,
  routePath: RoutePath,
  appHtml: string,
  lang: Language = 'fr'
): string {
  const htmlLang = lang === 'de' ? 'de-CH' : lang === 'en' ? 'en-CH' : 'fr-CH';
  let output = templateHtml.replace(/<html\s+lang="[^"]*"/i, `<html lang="${htmlLang}"`);

  // Strip the default homepage SEO tags so we never duplicate <title>, description, canonical, OG or Twitter tags
  output = output
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="(?:description|keywords|robots|twitter:[^"]+)"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="(?:og|article):[^"]+"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="(?:canonical|alternate)"[^>]*>\s*/gi, '')
    .replace(/<script\s+id="komero-ld-[^"]+"[^>]*>[\s\S]*?<\/script>\s*/gi, '');

  const headTags = buildRouteHeadTags(routePath, lang);
  output = output.replace('</head>', `    ${headTags}\n  </head>`);
  output = output.replace(
    /<div\s+id="root">\s*<\/div>/i,
    `<div id="root">${appHtml}</div>`
  );

  return output;
}
