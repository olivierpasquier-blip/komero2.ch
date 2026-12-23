import { useEffect, useState } from 'react';
import { Cookie, X } from 'lucide-react';
import type { Language } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { useCookieConsent } from './CookieConsentContext';
import { Link } from './Router';

interface CookieBannerCopy {
  regionAria: string;
  title: string;
  body: string;
  privacyLinkLabel: string;
  rejectAll: string;
  acceptAll: string;
  customize: string;
  saveChoices: string;
  closeAria: string;
  necessaryTitle: string;
  necessaryBadge: string;
  necessaryDesc: string;
  analyticsTitle: string;
  analyticsDesc: string;
  marketingTitle: string;
  marketingDesc: string;
  retentionNote: string;
}

const COOKIE_BANNER_COPY: Record<Language, CookieBannerCopy> = {
  fr: {
    regionAria: 'Gestion des cookies',
    title: 'Vos préférences de cookies',
    body: 'Nous utilisons Google Tag Manager pour mesurer l’audience du site uniquement avec votre accord. Tant que vous n’avez pas accepté, aucun cookie non essentiel n’est déposé.',
    privacyLinkLabel: 'Politique de confidentialité',
    rejectAll: 'Tout refuser',
    acceptAll: 'Tout accepter',
    customize: 'Personnaliser',
    saveChoices: 'Enregistrer mes choix',
    closeAria: 'Fermer les préférences de cookies',
    necessaryTitle: 'Cookies nécessaires',
    necessaryBadge: 'Toujours actifs',
    necessaryDesc:
      'Indispensables au fonctionnement du site et à la mémorisation de votre choix de consentement.',
    analyticsTitle: 'Mesure d’audience',
    analyticsDesc:
      'Google Analytics (via Google Tag Manager) pour comprendre quelles pages sont consultées et mesurer les demandes de contact, sans donnée personnelle.',
    marketingTitle: 'Marketing',
    marketingDesc:
      'Paramètres publicitaires Google Consent Mode v2 (ad_storage, ad_user_data, ad_personalization).',
    retentionNote: 'Choix conservé 6 mois, modifiable à tout moment depuis le pied de page.',
  },
  de: {
    regionAria: 'Cookie-Einstellungen',
    title: 'Ihre Cookie-Einstellungen',
    body: 'Wir nutzen Google Tag Manager zur Reichweitenmessung nur mit Ihrer Zustimmung. Solange Sie nicht zustimmen, wird kein nicht notwendiges Cookie gesetzt.',
    privacyLinkLabel: 'Datenschutzerklärung',
    rejectAll: 'Alle ablehnen',
    acceptAll: 'Alle akzeptieren',
    customize: 'Anpassen',
    saveChoices: 'Auswahl speichern',
    closeAria: 'Cookie-Einstellungen schliessen',
    necessaryTitle: 'Notwendige Cookies',
    necessaryBadge: 'Immer aktiv',
    necessaryDesc:
      'Erforderlich für den Betrieb der Website und zum Speichern Ihrer Cookie-Auswahl.',
    analyticsTitle: 'Reichweitenmessung',
    analyticsDesc:
      'Google Analytics (über Google Tag Manager) zur Auswertung der Seitenaufrufe und Formularanfragen, ohne personenbezogene Daten.',
    marketingTitle: 'Marketing',
    marketingDesc:
      'Werbe-Einstellungen gemäss Google Consent Mode v2 (ad_storage, ad_user_data, ad_personalization).',
    retentionNote:
      'Ihre Auswahl wird 6 Monate gespeichert und lässt sich jederzeit im Footer ändern.',
  },
  en: {
    regionAria: 'Cookie preferences',
    title: 'Your cookie preferences',
    body: 'We use Google Tag Manager to measure site audience only with your consent. Until you accept, Google Tag Manager is not loaded and no non-essential cookies are set.',
    privacyLinkLabel: 'Privacy Policy',
    rejectAll: 'Reject all',
    acceptAll: 'Accept all',
    customize: 'Customize',
    saveChoices: 'Save preferences',
    closeAria: 'Close cookie preferences',
    necessaryTitle: 'Essential cookies',
    necessaryBadge: 'Always active',
    necessaryDesc:
      'Required for core website functionality and to remember your consent choice.',
    analyticsTitle: 'Audience measurement',
    analyticsDesc:
      'Google Analytics (via Google Tag Manager) to measure page views and form submissions without sending personal data.',
    marketingTitle: 'Marketing',
    marketingDesc:
      'Advertising consent signals via Google Consent Mode v2 (ad_storage, ad_user_data, ad_personalization).',
    retentionNote:
      'Choice stored for 6 months and editable anytime from the footer.',
  },
};

export function CookieConsentBanner() {
  const { language } = useLanguage();
  const {
    consent,
    isBannerVisible,
    isCustomizeOpen,
    acceptAll,
    rejectAll,
    saveCustomPreferences,
    openCustomize,
    closeCookieManager,
  } = useCookieConsent();

  const [analyticsDraft, setAnalyticsDraft] = useState(false);
  const [marketingDraft, setMarketingDraft] = useState(false);

  useEffect(() => {
    if (isBannerVisible) {
      setAnalyticsDraft(Boolean(consent?.analytics));
      setMarketingDraft(Boolean(consent?.marketing));
    }
  }, [isBannerVisible, consent]);

  if (!isBannerVisible) {
    return null;
  }

  const copy = COOKIE_BANNER_COPY[language];

  // Equal visual weight across Reject all, Accept all, and Customize
  const equalActionButtonClass =
    'w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-2 sm:px-4 py-2 rounded-lg border border-[#1E293B] bg-white hover:bg-[#F8FAFC] text-[#1E293B] text-[13px] sm:text-sm leading-tight font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]';

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label={copy.regionAria}
      data-testid="cookie-consent-banner"
      className="fixed bottom-0 inset-x-0 lg:left-auto lg:right-4 lg:bottom-4 lg:w-[520px] lg:rounded-2xl lg:border-2 z-50 bg-white border-t-2 border-slate-200 shadow-[0_-16px_40px_-16px_rgba(15,23,42,0.22)] max-h-[85vh] overflow-y-auto print:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-5 py-3 sm:py-5 space-y-3 sm:space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <span className="hidden sm:flex w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-[#1E293B] items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="space-y-1 min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold text-[#1E293B] leading-snug">
                {copy.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {copy.body}{' '}
                <Link
                  to="/confidentialite"
                  className="text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] font-medium whitespace-nowrap"
                >
                  {copy.privacyLinkLabel}
                </Link>
                .
              </p>
            </div>
          </div>

          {consent && (
            <button
              type="button"
              onClick={closeCookieManager}
              aria-label={copy.closeAria}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:text-[#1E293B] hover:bg-slate-50 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {isCustomizeOpen && (
          <div
            data-testid="cookie-customize-panel"
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:p-4 space-y-3"
          >
            {/* Necessary */}
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200/80">
              <div className="space-y-0.5 min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[#1E293B]">{copy.necessaryTitle}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{copy.necessaryDesc}</p>
              </div>
              <span className="text-[11px] font-semibold text-[#047857] bg-emerald-50 border border-emerald-200 rounded-md px-2 py-1 whitespace-nowrap shrink-0">
                {copy.necessaryBadge}
              </span>
            </div>

            {/* Audience measurement */}
            <label
              htmlFor="cookie-toggle-analytics"
              className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200/80 cursor-pointer select-none"
            >
              <span className="space-y-0.5 min-w-0">
                <span className="block text-xs sm:text-sm font-bold text-[#1E293B]">
                  {copy.analyticsTitle}
                </span>
                <span className="block text-xs text-slate-600 leading-relaxed">
                  {copy.analyticsDesc}
                </span>
              </span>
              <input
                id="cookie-toggle-analytics"
                type="checkbox"
                checked={analyticsDraft}
                onChange={(e) => setAnalyticsDraft(e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB] shrink-0 cursor-pointer"
              />
            </label>

            {/* Marketing */}
            <label
              htmlFor="cookie-toggle-marketing"
              className="flex items-start justify-between gap-4 cursor-pointer select-none"
            >
              <span className="space-y-0.5 min-w-0">
                <span className="block text-xs sm:text-sm font-bold text-[#1E293B]">
                  {copy.marketingTitle}
                </span>
                <span className="block text-xs text-slate-600 leading-relaxed">
                  {copy.marketingDesc}
                </span>
              </span>
              <input
                id="cookie-toggle-marketing"
                type="checkbox"
                checked={marketingDraft}
                onChange={(e) => setMarketingDraft(e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB] shrink-0 cursor-pointer"
              />
            </label>
          </div>
        )}

        <div className="flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-start justify-between gap-3">
          <p className="hidden sm:block text-xs text-slate-500 leading-snug">
            {copy.retentionNote}
          </p>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-stretch gap-2 shrink-0">
            <button
              type="button"
              data-testid="cookie-reject-all"
              onClick={rejectAll}
              className={equalActionButtonClass}
            >
              {copy.rejectAll}
            </button>

            <button
              type="button"
              data-testid="cookie-accept-all"
              onClick={acceptAll}
              className={equalActionButtonClass}
            >
              {copy.acceptAll}
            </button>

            {isCustomizeOpen ? (
              <button
                type="button"
                data-testid="cookie-save-choices"
                onClick={() =>
                  saveCustomPreferences({
                    analytics: analyticsDraft,
                    marketing: marketingDraft,
                  })
                }
                className={equalActionButtonClass}
              >
                {copy.saveChoices}
              </button>
            ) : (
              <button
                type="button"
                data-testid="cookie-customize"
                onClick={openCustomize}
                className={equalActionButtonClass}
              >
                {copy.customize}
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
