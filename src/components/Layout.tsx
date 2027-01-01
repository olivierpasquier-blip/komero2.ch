import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { WHATSAPP_COPY, getWhatsAppUrl } from '../lib/whatsapp';
import { SITE_CONFIG, getSubscriptionPortalAction } from '../config/siteConfig';
import { isBlogArticlePath, isBlogRoutePath } from '../data/blogArticles';
import { ASSETS, getFeaturesOverview } from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { getIndustryList, isIndustryRoutePath } from '../i18n/industryTranslations';
import { TRANSLATIONS } from '../i18n/translations';
import { trackReportClick, trackReserveSpotClick } from '../lib/analytics';
import { getHreflangAlternates, getPageSeo, type FeatureRoutePath, type RoutePath } from '../lib/seo';
import { useCookieConsent } from './CookieConsentContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Link, useRouter } from './Router';

const FEATURE_PATHS = new Set<RoutePath>([
  '/gestion-fiche-google',
  '/avis-google-ia',
  '/reseaux-sociaux',
  '/repondeur-sms',
  '/repondeur-sms-whatsapp',
  '/campagnes-sms-flash',
  '/veille-concurrence',
]);

export function KomeroBrandMark({ inverted = false }: { inverted?: boolean }) {
  if (inverted) {
    return (
      <span className="inline-flex items-center shrink-0">
        <img
          src={ASSETS.logoFooterDark}
          alt="Komero"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-12 sm:h-14 w-auto object-contain object-left block"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0">
      <img
        src={ASSETS.logoHeader}
        alt="Komero"
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        className="h-8 sm:h-9 w-auto object-contain block"
      />
    </span>
  );
}

export function Breadcrumb({ path }: { path: RoutePath }) {
  const { language } = useLanguage();
  if (path === '/') return null;

  const t = TRANSLATIONS[language].nav;
  const pageSeo = getPageSeo(path, language);
  const isBlogArticle = isBlogArticlePath(path);

  return (
    <nav aria-label={t.breadcrumbAria} className="bg-[#F8FAFC] border-b border-slate-200/80 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 min-w-0">
          <li className="shrink-0">
            <Link to="/" className="hover:text-[#2563EB] transition-colors">
              {t.breadcrumbHome}
            </Link>
          </li>
          <li aria-hidden="true" className="text-slate-400 shrink-0">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          {isBlogArticle && (
            <>
              <li className="shrink-0">
                <Link to="/blog" className="hover:text-[#2563EB] transition-colors">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-400 shrink-0">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
            </>
          )}
          <li aria-current="page" className="font-medium text-[#1E293B] truncate">
            {pageSeo.breadcrumbLabel}
          </li>
        </ol>
      </div>
    </nav>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { path } = useRouter();
  const { language } = useLanguage();
  const { isBannerVisible, openCookieManager } = useCookieConsent();
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [featuresMenuOpen, setFeaturesMenuOpen] = useState(false);
  const [industriesMenuOpen, setIndustriesMenuOpen] = useState(false);
  const [formInputFocused, setFormInputFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const industriesDropdownRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[language];
  // Bandeau du haut : bilan gratuit partout, essai sur les tarifs, rien sur la page de lancement.
  const isPricingRoute = path === '/tarifs';
  const showTopBanner = path !== '/lancement';
  const topBanner = isPricingRoute
    ? {
        href: '/lancement',
        ...{
          de: {
            text: 'Startangebot in der Westschweiz: 30 Tage gratis für die ersten 5 Geschäfte, ohne Kreditkarte.',
            cta: 'Jetzt sichern',
          },
          en: {
            text: 'Switzerland launch offer: 30 days free for the first 5 shops, no credit card.',
            cta: 'Claim it',
          },
          fr: {
            text: 'Offre de lancement en Suisse romande : 30 jours offerts aux 5 premiers commerces, sans carte bancaire.',
            cta: 'J’en profite',
          },
        }[language],
      }
    : {
        href: '/#audit-gratuit',
        ...{
          de: {
            text: 'Wie steht Ihre Google-Bewertung im Vergleich zu Ihren Nachbarn?',
            cta: 'Gratis-Check in 24 Std.',
          },
          en: {
            text: 'How does your Google rating compare with your neighbours?',
            cta: 'Free report within 24 h',
          },
          fr: {
            text: 'Votre note Google face à vos voisins\u00a0?',
            cta: 'Radar Quartier gratuit sous 24 h',
          },
        }[language],
      };
  const topBannerDismissAria =
    language === 'de' ? 'Banner schliessen' : language === 'en' ? 'Dismiss banner' : 'Fermer le bandeau';
  const mobileStickyCallLabel =
    language === 'de' ? 'Anrufen' : language === 'en' ? 'Call' : 'Appeler';
  const mobileStickyPositionLabel =
    language === 'de'
      ? 'Mein Gratis-Check'
      : language === 'en'
        ? 'My free report'
        : 'Mon bilan gratuit';
  const mobileStickyNavAria =
    language === 'de'
      ? 'Schnellzugriff Mobil'
      : language === 'en'
        ? 'Mobile quick actions'
        : 'Actions rapides mobile';
  const aboutLabel =
    language === 'de' ? 'Über uns' : language === 'en' ? 'About us' : 'Qui sommes-nous';
  const manageCookiesLabel =
    language === 'de'
      ? 'Cookies verwalten'
      : language === 'en'
        ? 'Manage cookies'
        : 'Gérer mes cookies';
  const franceSiteLabel =
    language === 'de'
      ? 'Geschäft in Frankreich? Website in Euro'
      : language === 'en'
        ? 'Shop in France? Site in euros'
        : 'Commerce en France ? Site en euros';
  const franceSiteHref =
    getHreflangAlternates(path).find((item) => item.hrefLang === 'fr-FR')?.href ??
    'https://www.komero.fr/';
  const featuresOverview = getFeaturesOverview(language);
  const industriesList = getIndustryList(language);
  const isFeatureRoute = FEATURE_PATHS.has(path as FeatureRoutePath);
  const isIndustryRoute = isIndustryRoutePath(path);
  const portalAction = getSubscriptionPortalAction(SITE_CONFIG, language);
  const portalExternalProps = portalAction.isExternalPortal
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {};

  useEffect(() => {
    setFeaturesMenuOpen(false);
    setIndustriesMenuOpen(false);
    setMobileMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (!featuresMenuOpen && !industriesMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        featuresMenuOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setFeaturesMenuOpen(false);
      }
      if (
        industriesMenuOpen &&
        industriesDropdownRef.current &&
        !industriesDropdownRef.current.contains(event.target as Node)
      ) {
        setIndustriesMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFeaturesMenuOpen(false);
        setIndustriesMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [featuresMenuOpen, industriesMenuOpen]);

  useEffect(() => {
    const isFormField = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (isFormField(event.target)) {
        setFormInputFocused(true);
      }
    };

    const handleFocusOut = () => {
      window.setTimeout(() => {
        setFormInputFocused(isFormField(document.activeElement));
      }, 60);
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      {/* Bandeau du haut, cliquable et fermable */}
      {showTopBanner && bannerVisible && (
        <div
          role="region"
          aria-label={topBanner.cta}
          data-testid="top-banner"
          className="bg-[#11223E] text-white border-b border-slate-700/80 print:hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
            <p className="flex-1 min-w-0 text-center sm:text-left text-xs sm:text-sm font-medium text-slate-100 leading-snug">
              <Link
                to={topBanner.href}
                onClick={() =>
                  isPricingRoute ? trackReserveSpotClick('top_banner') : trackReportClick('top_banner')
                }
                className="inline-block py-1 text-white rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {topBanner.text}{' '}
                <span className="font-bold underline underline-offset-4 whitespace-nowrap">
                  {topBanner.cta}&nbsp;→
                </span>
              </Link>
            </p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label={topBannerDismissAria}
              data-testid="dismiss-launch-banner"
              className="inline-flex items-center justify-center w-7 h-7 rounded-md text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Sticky Header: Brand | Navigation | Primary CTA + SVG Flag Switcher */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Official Transparent Komero Logo */}
          <Link
            to="/"
            aria-label={t.nav.logoAria}
            onClick={() => setMobileMenuOpen(false)}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg py-1 shrink-0"
          >
            <KomeroBrandMark />
          </Link>

          {/* Center: Clean single-line navigation */}
          <nav
            aria-label={t.nav.mainNavAria}
            className="hidden xl:flex items-center gap-3.5 2xl:gap-5 text-sm font-medium text-slate-600"
          >
            <Link
              to="/"
              aria-current={path === '/' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                path === '/'
                  ? 'text-[#1E293B] font-semibold border-[#2563EB]'
                  : 'border-transparent hover:text-[#1E293B] hover:border-slate-300'
              }`}
            >
              {t.nav.home}
            </Link>

            {/* Dropdown: Fonctionnalités / Funktionen / Features */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={featuresMenuOpen}
                aria-haspopup="menu"
                aria-controls="features-dropdown-menu"
                onClick={() => {
                  setIndustriesMenuOpen(false);
                  setFeaturesMenuOpen((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm ${
                  isFeatureRoute || featuresMenuOpen
                    ? 'text-[#1E293B] font-semibold border-[#2563EB]'
                    : 'border-transparent hover:text-[#1E293B] hover:border-slate-300'
                }`}
              >
                <span>{t.nav.features}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    featuresMenuOpen ? 'rotate-180 text-[#2563EB]' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {featuresMenuOpen && (
                <div
                  id="features-dropdown-menu"
                  role="menu"
                  aria-label={t.nav.featuresDropdownAria}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[440px] rounded-2xl border border-slate-200 bg-white shadow-[0_24px_48px_-16px_rgba(30,41,59,0.16)] p-3 z-50"
                >
                  <div className="space-y-1">
                    {featuresOverview.map((feature) => {
                      const active = path === feature.path;
                      return (
                        <Link
                          key={feature.path}
                          role="menuitem"
                          to={feature.path}
                          onClick={() => setFeaturesMenuOpen(false)}
                          className={`flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors ${
                            active
                              ? 'bg-blue-50/90 text-[#1E293B]'
                              : 'hover:bg-[#F8FAFC] text-[#1E293B]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1E293B] truncate">
                              {feature.number}. {feature.shortTitle}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5 truncate">
                              {feature.subtitle}
                            </p>
                          </div>
                          <span
                            className={`text-[11px] font-semibold whitespace-nowrap shrink-0 mt-0.5 ${
                              feature.tierId === 'essentiel'
                                ? 'text-[#2563EB]'
                                : 'text-[#047857]'
                            }`}
                          >
                            {feature.tierLabel}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown: Votre métier / Ihre Branche / Your Industry */}
            <div ref={industriesDropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={industriesMenuOpen}
                aria-haspopup="menu"
                aria-controls="industries-dropdown-menu"
                onClick={() => {
                  setFeaturesMenuOpen(false);
                  setIndustriesMenuOpen((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm ${
                  isIndustryRoute || industriesMenuOpen
                    ? 'text-[#1E293B] font-semibold border-[#2563EB]'
                    : 'border-transparent hover:text-[#1E293B] hover:border-slate-300'
                }`}
              >
                <span>{t.nav.industries}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    industriesMenuOpen ? 'rotate-180 text-[#2563EB]' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {industriesMenuOpen && (
                <div
                  id="industries-dropdown-menu"
                  role="menu"
                  aria-label={t.nav.industriesDropdownAria}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[380px] rounded-2xl border border-slate-200 bg-white shadow-[0_24px_48px_-16px_rgba(30,41,59,0.16)] p-3 z-50"
                >
                  <div className="space-y-1">
                    {industriesList.map((industry) => {
                      const active = path === industry.path;
                      return (
                        <Link
                          key={industry.path}
                          role="menuitem"
                          to={industry.path}
                          onClick={() => setIndustriesMenuOpen(false)}
                          className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                            active
                              ? 'bg-blue-50/90 text-[#1E293B]'
                              : 'hover:bg-[#F8FAFC] text-[#1E293B]'
                          }`}
                        >
                          <p className="text-sm font-semibold text-[#1E293B] truncate">
                            {industry.name}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">
                            {industry.shortSubtitle}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/tarifs"
              aria-current={path === '/tarifs' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                path === '/tarifs'
                  ? 'text-[#1E293B] font-semibold border-[#2563EB]'
                  : 'border-transparent hover:text-[#1E293B] hover:border-slate-300'
              }`}
            >
              {t.nav.pricing}
            </Link>

            <Link
              to="/blog"
              aria-current={isBlogRoutePath(path) ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isBlogRoutePath(path)
                  ? 'text-[#1E293B] font-semibold border-[#2563EB]'
                  : 'border-transparent hover:text-[#1E293B] hover:border-slate-300'
              }`}
            >
              Blog
            </Link>

            <Link
              to="/qui-sommes-nous"
              aria-current={path === '/qui-sommes-nous' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                path === '/qui-sommes-nous'
                  ? 'text-[#1E293B] font-semibold border-[#2563EB]'
                  : 'border-transparent hover:text-[#1E293B] hover:border-slate-300'
              }`}
            >
              {aboutLabel}
            </Link>

            <Link
              to="/contact"
              aria-current={path === '/contact' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                path === '/contact'
                  ? 'text-[#1E293B] font-semibold border-[#2563EB]'
                  : 'border-transparent hover:text-[#1E293B] hover:border-slate-300'
              }`}
            >
              {t.nav.contact}
            </Link>
          </nav>

          {/* Right: Primary Radar CTA + Vector SVG Flag Switcher + Mobile Burger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              to="/#audit-gratuit"
              className="hidden md:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
            >
              {t.nav.primaryCta}
            </Link>

            {/* Desktop SVG Flag Language Switcher (top-right) */}
            <div className="hidden sm:flex items-center">
              <LanguageSwitcher />
            </div>

            {/* Drapeaux compacts ; sous 370 px ils débordent, la langue reste dans le menu. */}
            <div className="hidden min-[370px]:max-sm:flex items-center">
              <LanguageSwitcher compact />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#1E293B] hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Burger Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label={t.nav.mobileMenuAria}
            className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 shadow-lg max-h-[82vh] overflow-y-auto"
          >
            {/* Language Switcher inside Mobile Menu */}
            <div className="flex items-center justify-between gap-3 px-3 py-2.5 mb-2 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <span className="text-xs font-semibold text-slate-600">
                {t.nav.mobileLanguageLabel}
              </span>
              <LanguageSwitcher onSelect={() => setMobileMenuOpen(false)} />
            </div>

            <div className="flex flex-col space-y-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-base font-medium ${
                  path === '/' ? 'bg-blue-50 text-[#2563EB]' : 'text-[#1E293B] hover:bg-slate-50'
                }`}
              >
                {t.nav.home}
              </Link>

              <p className="px-3 pt-2 pb-1 text-xs font-semibold text-slate-500">
                {t.nav.mobileFeaturesHeading}
              </p>

              {featuresOverview.map((feature) => (
                <Link
                  key={feature.path}
                  to={feature.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    path === feature.path
                      ? 'bg-blue-50 text-[#2563EB]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {feature.number}. {feature.shortTitle}
                </Link>
              ))}

              <div className="my-2 border-t border-slate-100" />

              <p className="px-3 pt-1 pb-1 text-xs font-semibold text-slate-500">
                {t.nav.mobileIndustriesHeading}
              </p>

              {industriesList.map((industry) => (
                <Link
                  key={industry.path}
                  to={industry.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    path === industry.path
                      ? 'bg-blue-50 text-[#2563EB]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {industry.name}
                </Link>
              ))}

              <div className="my-2 border-t border-slate-100" />

              <Link
                to="/tarifs"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-base font-medium ${
                  path === '/tarifs'
                    ? 'bg-blue-50 text-[#2563EB]'
                    : 'text-[#1E293B] hover:bg-slate-50'
                }`}
              >
                {t.nav.pricing}
              </Link>

              <Link
                to="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-base font-medium ${
                  isBlogRoutePath(path)
                    ? 'bg-blue-50 text-[#2563EB]'
                    : 'text-[#1E293B] hover:bg-slate-50'
                }`}
              >
                Blog
              </Link>

              <Link
                to="/qui-sommes-nous"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-base font-medium ${
                  path === '/qui-sommes-nous'
                    ? 'bg-blue-50 text-[#2563EB]'
                    : 'text-[#1E293B] hover:bg-slate-50'
                }`}
              >
                {aboutLabel}
              </Link>

              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-base font-medium ${
                  path === '/contact'
                    ? 'bg-blue-50 text-[#2563EB]'
                    : 'text-[#1E293B] hover:bg-slate-50'
                }`}
              >
                {t.nav.contact}
              </Link>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-2.5">
              <Link
                to="/#audit-gratuit"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[#2563EB] text-white text-sm font-semibold text-center"
              >
                {t.home.primaryCta}
              </Link>
              <Link
                to="/lancement"
                onClick={() => {
                  trackReserveSpotClick('mobile_menu');
                  setMobileMenuOpen(false);
                }}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-[#1E293B] text-sm font-semibold text-[#1E293B] text-center"
              >
                {t.home.trialCta}
              </Link>
            </div>
          </nav>
        )}
      </header>

      <Breadcrumb path={path} />

      <main className="flex-1">{children}</main>

      {/* Unified Deep Komero Navy Footer (#11223E) */}
      <footer className="bg-[#11223E] text-slate-300 border-t border-slate-800/80 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 md:pb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand, Localized Baseline & Swiss Coordinates */}
            <div className="lg:col-span-3 space-y-4">
              <Link to="/" aria-label={t.nav.logoAria} className="inline-block -ml-2">
                <KomeroBrandMark inverted />
              </Link>
              <div className="space-y-1.5 max-w-sm">
                <p className="text-sm font-bold text-white leading-snug">{t.footer.headline}</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t.footer.baseline}
                </p>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 pt-1">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.footer.locationLine}</span>
                </li>
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.contactPhoneE164}`}
                    className="inline-flex items-center gap-2 text-white font-semibold hover:text-blue-300 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{SITE_CONFIG.contactPhoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl(language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white font-semibold hover:text-blue-300 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    <span>{WHATSAPP_COPY[language].long}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium"
                  >
                    <Mail className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </a>
                </li>
              </ul>
              <div className="flex items-center gap-2 text-xs text-emerald-400 pt-1">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.footer.privacyBadge}</span>
              </div>
            </div>

            {/* 6 Features */}
            <div className="lg:col-span-2 space-y-3 lg:pt-3">
              <h2 className="text-sm font-semibold text-white">{t.footer.featuresHeading}</h2>
              <ul className="space-y-2.5 text-sm">
                {featuresOverview.map((feature) => (
                  <li key={feature.path}>
                    <Link to={feature.path} className="hover:text-white transition-colors">
                      {feature.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5 Industries */}
            <div className="lg:col-span-2 space-y-3 lg:pt-3">
              <h2 className="text-sm font-semibold text-white">{t.footer.industriesHeading}</h2>
              <ul className="space-y-2.5 text-sm">
                {industriesList.map((industry) => (
                  <li key={industry.path}>
                    <Link to={industry.path} className="hover:text-white transition-colors">
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-3 lg:pt-3">
              <h2 className="text-sm font-semibold text-white">{t.footer.navigationHeading}</h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link to="/qui-sommes-nous" className="hover:text-white transition-colors">
                    {aboutLabel}
                  </Link>
                </li>
                <li>
                  <Link to="/lancement" className="hover:text-white transition-colors">
                    {language === 'de'
                      ? 'Startangebot (30 Tage gratis)'
                      : language === 'en'
                        ? 'Launch offer (30 days free)'
                        : 'Offre de lancement (30 jours offerts)'}
                  </Link>
                </li>
                <li>
                  <Link to="/tarifs" className="hover:text-white transition-colors">
                    {t.nav.pricing}
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    {t.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal Information & Subscription Portal */}
            <div className="lg:col-span-3 space-y-3 lg:pt-3">
              <h2 className="text-sm font-semibold text-white">{t.footer.legalHeading}</h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/mentions-legales" className="hover:text-white transition-colors">
                    {t.footer.mentionsLink}
                  </Link>
                </li>
                <li>
                  <Link to="/cgv" className="hover:text-white transition-colors">
                    {t.footer.cgvLink}
                  </Link>
                </li>
                <li>
                  <Link to="/confidentialite" className="hover:text-white transition-colors">
                    {t.footer.privacyLink}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    data-testid="footer-manage-cookies"
                    onClick={openCookieManager}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {manageCookiesLabel}
                  </button>
                </li>
                <li>
                  <a
                    href={portalAction.href}
                    {...portalExternalProps}
                    className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                  >
                    {t.footer.manageSubscription}
                  </a>
                </li>
              </ul>
              <p className="text-xs text-slate-300/90 pt-2 leading-relaxed">
                {t.footer.manageNoticePrefix.trimEnd()}{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-emerald-400 font-semibold hover:underline"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-700/70 space-y-3 text-xs text-slate-400">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p>
                © {new Date().getFullYear()} {SITE_CONFIG.brandName} — {t.footer.copyrightSuffix}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={franceSiteHref}
                  hrefLang="fr-FR"
                  data-testid="footer-france-site"
                  className="text-white font-semibold hover:underline"
                >
                  {franceSiteLabel}
                </a>
                <span aria-hidden="true">·</span>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
                <span aria-hidden="true">·</span>
                <Link to="/qui-sommes-nous" className="hover:text-white transition-colors">
                  {aboutLabel}
                </Link>
                <span aria-hidden="true">·</span>
                <Link to="/mentions-legales" className="hover:text-white transition-colors">
                  {t.footer.mentionsLink}
                </Link>
                <span aria-hidden="true">·</span>
                <Link to="/cgv" className="hover:text-white transition-colors">
                  {t.footer.cgvShort}
                </Link>
                <span aria-hidden="true">·</span>
                <Link to="/confidentialite" className="hover:text-white transition-colors">
                  {t.footer.privacyShort}
                </Link>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={openCookieManager}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {manageCookiesLabel}
                </button>
                <span aria-hidden="true">·</span>
                <a
                  href={portalAction.href}
                  {...portalExternalProps}
                  className="hover:text-white transition-colors"
                >
                  {t.footer.manageSubscription}
                </a>
              </div>
            </div>
            <p className="text-[11px] text-slate-400/90 leading-relaxed">
              {SITE_CONFIG.legalIdentityFull} — {SITE_CONFIG.legalVatMention}
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar (hidden when cookie banner, mobile menu, or form input is active) */}
      {!mobileMenuOpen && !formInputFocused && !isBannerVisible && (
        <nav
          aria-label={mobileStickyNavAria}
          data-testid="mobile-sticky-bar"
          className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.18)] px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] print:hidden"
        >
          <div className="grid grid-cols-[1fr_1fr_1.35fr] gap-2 max-w-md mx-auto">
            <a
              href={`tel:${SITE_CONFIG.contactPhoneE164}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-[#1E293B] text-xs font-bold hover:bg-slate-50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Phone className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
              <span>{mobileStickyCallLabel}</span>
            </a>
            <a
              href={getWhatsAppUrl(language)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 rounded-lg border border-[#047857] bg-emerald-50 text-[#065F46] text-xs font-bold hover:bg-emerald-100 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{WHATSAPP_COPY[language].short}</span>
            </a>
            <Link
              to="/#audit-gratuit"
              className="inline-flex items-center justify-center px-3 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {mobileStickyPositionLabel}
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
