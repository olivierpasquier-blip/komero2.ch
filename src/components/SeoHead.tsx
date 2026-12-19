import { useEffect } from 'react';
import { getPricingFaq } from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { getIndustryFaq, isIndustryRoutePath } from '../i18n/industryTranslations';
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
  buildTeamPersonsJsonLd,
  getCanonicalUrl,
  getHreflangAlternates,
  getPageSeo,
  OG_IMAGE_URL,
} from '../lib/seo';
import { useRouter } from './Router';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let link = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: Record<string, unknown> | null) {
  const existing = document.head.querySelector(`script#${id}[type="application/ld+json"]`);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = existing ?? document.createElement('script');
  script.id = id;
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function SeoHead() {
  const { path } = useRouter();
  const { language } = useLanguage();

  useEffect(() => {
    const meta = getPageSeo(path, language);
    const canonicalUrl = getCanonicalUrl(path);
    const hreflangAlternates = getHreflangAlternates(path);
    const htmlLang = language === 'de' ? 'de-CH' : language === 'en' ? 'en-CH' : 'fr-CH';
    const ogLocale = language === 'de' ? 'de_CH' : language === 'en' ? 'en_CH' : 'fr_CH';

    document.documentElement.lang = htmlLang;
    document.title = meta.title;

    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'keywords', meta.keywords.join(', '));
    upsertMeta('name', 'robots', meta.robots);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Komero');
    upsertMeta('property', 'og:locale', ogLocale);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', OG_IMAGE_URL);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', OG_IMAGE_URL);

    upsertLink('canonical', canonicalUrl);

    // Refresh hreflang alternates (fr-CH -> www.komero.ch, fr-FR & x-default -> www.komero.fr)
    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());
    for (const alt of hreflangAlternates) {
      const link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', alt.hrefLang);
      link.setAttribute('href', alt.href);
      document.head.appendChild(link);
    }

    // Strict JSON-LD structured data:
    // - Organization on all pages
    // - BreadcrumbList on interior pages (path !== '/')
    // - SoftwareApplication on homepage (/) and /tarifs
    // - FAQPage ONLY on pages displaying an FAQ (/tarifs and the 5 /metiers/* pages)
    // - Person (@graph for Olivier Pasquier & Mathieu Guillemot) on /qui-sommes-nous
    upsertJsonLd('komero-ld-org', buildOrganizationJsonLd());
    upsertJsonLd(
      'komero-ld-breadcrumb',
      path !== '/' ? buildBreadcrumbJsonLd(path, language) : null
    );
    upsertJsonLd(
      'komero-ld-software',
      path === '/' || path === '/tarifs' ? buildSoftwareApplicationJsonLd(language) : null
    );

    if (path === '/tarifs') {
      upsertJsonLd('komero-ld-faq', buildFaqPageJsonLd(getPricingFaq(language)));
    } else if (isIndustryRoutePath(path)) {
      upsertJsonLd('komero-ld-faq', buildFaqPageJsonLd(getIndustryFaq(path, language)));
    } else {
      upsertJsonLd('komero-ld-faq', null);
    }

    upsertJsonLd(
      'komero-ld-team',
      path === '/qui-sommes-nous' ? buildTeamPersonsJsonLd(language) : null
    );
  }, [path, language]);

  return null;
}
