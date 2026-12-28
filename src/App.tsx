import { useEffect, type ReactNode } from 'react';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { CookieConsentProvider, useCookieConsent } from './components/CookieConsentContext';
import { Layout } from './components/Layout';
import { PaymentSuccessModal } from './components/PaymentSuccessModal';
import { RouterProvider, useRouter } from './components/Router';
import { SeoHead } from './components/SeoHead';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import type { Language } from './config/siteConfig';
import { captureUtmParams, trackPageView } from './lib/analytics';
import { getCanonicalUrl, getLocalizedPath, getPageSeo, type RoutePath } from './lib/seo';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { ContactPage } from './pages/ContactPage';
import { GoogleProfilePage } from './pages/GoogleProfilePage';
import { GoogleReviewsPage } from './pages/GoogleReviewsPage';
import { HomePage } from './pages/HomePage';
import { IndustryPage } from './pages/IndustryPage';
import { LaunchPage } from './pages/LaunchPage';
import { LegalPage } from './pages/LegalPage';
import { MarketWatchPage } from './pages/MarketWatchPage';
import { PricingPage } from './pages/PricingPage';
import { SmsFlashPage } from './pages/SmsFlashPage';
import { SmsResponderPage } from './pages/SmsResponderPage';
import { SocialMediaPage } from './pages/SocialMediaPage';
import { TeamPage } from './pages/TeamPage';

function PageContent() {
  const { path } = useRouter();

  switch (path) {
    case '/gestion-fiche-google':
      return <GoogleProfilePage />;
    case '/avis-google-ia':
      return <GoogleReviewsPage />;
    case '/reseaux-sociaux':
      return <SocialMediaPage />;
    case '/repondeur-sms':
    case '/repondeur-sms-whatsapp':
      return <SmsResponderPage />;
    case '/campagnes-sms-flash':
      return <SmsFlashPage />;
    case '/veille-concurrence':
      return <MarketWatchPage />;
    case '/metiers/boulangerie-patisserie':
    case '/metiers/salon-coiffure-beaute':
    case '/metiers/restaurant-cafe':
    case '/metiers/caviste-epicerie-fine':
    case '/metiers/boutique-independante':
      return <IndustryPage path={path} />;
    case '/lancement':
      return <LaunchPage />;
    case '/tarifs':
      return <PricingPage />;
    case '/blog':
      return <BlogIndexPage />;
    case '/blog/jours-feries-vaud-lausanne-horaires-google':
    case '/blog/referencement-google-maps-lausanne':
    case '/blog/avis-google-valais-commerces-bilingues':
    case '/blog/recolter-avis-google-suisse-romande':
    case '/blog/jours-feries-geneve-horaires-google':
    case '/blog/repondre-avis-google-lausanne':
    case '/blog/commerce-fribourg-francais-allemand':
      return <BlogArticlePage path={path} />;
    case '/contact':
      return <ContactPage />;
    case '/qui-sommes-nous':
      return <TeamPage />;
    case '/mentions-legales':
    case '/informations-legales':
      return <LegalPage docType="mentions-legales" />;
    case '/cgv':
      return <LegalPage docType="cgv" />;
    case '/confidentialite':
      return <LegalPage docType="confidentialite" />;
    case '/':
    default:
      return <HomePage />;
  }
}

function AppShell() {
  const { path, search } = useRouter();
  const { language } = useLanguage();
  const { analyticsGranted } = useCookieConsent();

  useEffect(() => {
    captureUtmParams(search);
  }, [search]);

  useEffect(() => {
    if (!analyticsGranted) return;
    const meta = getPageSeo(path, language);
    trackPageView({
      pagePath: getLocalizedPath(path, language),
      pageTitle: meta.title,
      pageLocation: getCanonicalUrl(path, language),
    });
  }, [path, language, analyticsGranted]);

  return (
    <>
      <SeoHead />
      <Layout>
        <PageContent />
      </Layout>
      <PaymentSuccessModal />
      <CookieConsentBanner />
    </>
  );
}

export interface AppProps {
  initialPath?: RoutePath;
  initialSearch?: string;
  initialLanguage?: Language;
}

export function App({ initialPath, initialSearch, initialLanguage }: AppProps) {
  return (
    <RouterProvider
      initialPath={initialPath}
      initialLanguage={initialLanguage}
      initialSearch={initialSearch}
    >
      <UrlLanguageProvider>
        <CookieConsentProvider>
          <AppShell />
        </CookieConsentProvider>
      </UrlLanguageProvider>
    </RouterProvider>
  );
}

function UrlLanguageProvider({ children }: { children: ReactNode }) {
  const { language } = useRouter();
  return <LanguageProvider language={language}>{children}</LanguageProvider>;
}

export default App;
