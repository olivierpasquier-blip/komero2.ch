import { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gift,
  MessageSquare,
  PhoneMissed,
  QrCode,
  Star,
  UserPlus,
} from 'lucide-react';
import { getFeaturedLatestBlogArticles } from '../data/blogArticles';
import {
  getPricingFaq,
  getPricingPlans,
  getStarterPackSteps,
} from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { trackReserveSpotClick } from '../lib/analytics';
import { Link } from '../components/Router';
import { RadarInlineForm } from '../components/RadarInlineForm';
import { ReviewToPostShowcase } from '../components/ReviewToPostShowcase';
import { StarterPackVisual } from '../components/StarterPackVisual';
import { TeamAvatar } from '../components/TeamAvatar';
import { HeroCompositeMockup } from '../components/mockups/HeroCompositeMockup';

const HOME_BENEFITS_COPY = {
  fr: {
    kicker: '3 bénéfices au quotidien',
    h2: 'Appels manqués, avis Google et posts : l’essentiel sans y passer vos soirées',
    subtitle:
      'Vous gardez la main sur vos publications et vos réponses. En Premium, votre SMS d’appel manqué part aussitôt quand vous êtes occupé.',
    allToolsLink: 'Voir les 6 fonctionnalités et les tarifs',
  },
  de: {
    kicker: '3 Vorteile im Alltag',
    h2: 'Verpasste Anrufe, Google-Bewertungen und Beiträge: das Wesentliche ohne Überstunden',
    subtitle:
      'Sie behalten die Freigabe für Ihre Antworten und Beiträge. Mit Premium geht Ihre SMS bei verpasstem Anruf sofort raus, wenn Sie beschäftigt sind.',
    allToolsLink: 'Alle 6 Funktionen & Preise ansehen',
  },
  en: {
    kicker: '3 everyday benefits',
    h2: 'Missed calls, Google reviews, and posts: the essentials without working late',
    subtitle:
      'You keep approval over every reply and post. With Premium, your missed-call SMS goes out immediately while you are busy.',
    allToolsLink: 'View all 6 features and CHF plans',
  },
} as const;

const HOME_RADAR_COPY = {
  fr: {
    kicker: 'Radar Quartier · Diagnostic gratuit',
    h2: 'Voyez votre position face à vos voisins sur Google',
    body: 'Nous comparons votre note Google, votre nombre d’avis et l’état de votre fiche Google face aux commerces voisins du même type. Gratuit et sans engagement.',
    points: [
      'Votre note et votre nombre d’avis comparés aux commerces voisins du même type sur Google',
      'État de votre fiche Google (horaires, informations et réponses aux avis)',
      'Présentation claire en 5 minutes par téléphone avec Olivier',
    ],
  },
  de: {
    kicker: 'Quartier-Radar · Kostenlose Analyse',
    h2: 'Sehen Sie Ihre Position gegenüber Ihren Nachbarn auf Google',
    body: 'Wir vergleichen Ihre Google-Bewertung, die Anzahl Ihrer Rezensionen und den Zustand Ihres Google-Profils mit benachbarten Geschäften derselben Branche. Kostenlos und unverbindlich.',
    points: [
      'Ihre Bewertung und Anzahl Rezensionen im Vergleich zu benachbarten Geschäften derselben Branche auf Google',
      'Zustand Ihres Google-Profils (Öffnungszeiten, Angaben und Bewertungsantworten)',
      'Klare Vorstellung in 5 Minuten am Telefon mit Olivier',
    ],
  },
  en: {
    kicker: 'Neighborhood Radar · Free check',
    h2: 'See your position vs. your neighbors on Google',
    body: 'We compare your Google rating, review count, and Google Business Profile status against nearby shops of the same type. Free and with no obligation.',
    points: [
      'Your Google rating and review count compared to nearby shops of the same type',
      'Health of your Google Business Profile (hours, details, and review replies)',
      'Clear 5-minute phone walkthrough with Olivier',
    ],
  },
} as const;

const HOME_TEAM_COPY = {
  fr: {
    kicker: 'L’équipe',
    heading: 'Un expert du retail, un spécialiste du logiciel : un outil pensé pour votre magasin.',
    summary:
      'Un ancien responsable de commerces à Genève et à Vésenaz et un directeur technique, tous deux basés à Lyon et à votre écoute.',
    olivierRole: 'Fondateur',
    olivierAlt: 'Olivier Pasquier, fondateur de Komero',
    mathieuRole: 'Directeur technique',
    mathieuAlt: 'Mathieu Guillemot, directeur technique de Komero',
    cta: 'Découvrir qui sommes-nous',
  },
  de: {
    kicker: 'Das Team',
    heading: 'Ein Retail-Experte, ein Software-Spezialist: ein Werkzeug, gemacht für Ihr Geschäft.',
    summary:
      'Ein ehemaliger Ladenverantwortlicher in Genf und Vésenaz und ein technischer Leiter — beide mit Sitz in Lyon und persönlich für Sie da.',
    olivierRole: 'Gründer',
    olivierAlt: 'Olivier Pasquier, Gründer von Komero',
    mathieuRole: 'Technischer Leiter',
    mathieuAlt: 'Mathieu Guillemot, technischer Leiter von Komero',
    cta: 'Mehr über uns erfahren',
  },
  en: {
    kicker: 'The team',
    heading: 'A retail expert and a software specialist: a tool designed for your shop.',
    summary:
      'A former retail manager in Geneva and Vésenaz and a CTO, both based in Lyon and working side by side for independent shops.',
    olivierRole: 'Founder',
    olivierAlt: 'Olivier Pasquier, founder of Komero',
    mathieuRole: 'Chief Technology Officer',
    mathieuAlt: 'Mathieu Guillemot, Chief Technology Officer of Komero',
    cta: 'Meet the team',
  },
} as const;

const HOME_PRICING_COPY = {
  fr: {
    kicker: 'Tarifs en CHF · Sans engagement',
    h2: 'Deux formules claires, sans surprise',
    subtitle:
      '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire et avec arrêt automatique. Vous continuez seulement si vous le décidez.',
    detailLink: 'Comparer le détail des formules',
    trialCta: 'Essayer 30 jours gratuitement',
    noCommitment: 'Sans engagement',
  },
  de: {
    kicker: 'Preise in CHF · Ohne Vertragsbindung',
    h2: 'Zwei klare Pakete, ohne Überraschungen',
    subtitle:
      '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte und mit automatischem Stopp. Sie machen nur weiter, wenn Sie es möchten.',
    detailLink: 'Paketdetails vergleichen',
    trialCta: '30 Tage kostenlos testen',
    noCommitment: 'Ohne Vertragsbindung',
  },
  en: {
    kicker: 'CHF pricing · No commitment',
    h2: 'Two clear plans, with no surprises',
    subtitle:
      '30 days free for the first 5 Swiss shops, no credit card and automatic stop. You only continue if you decide to.',
    detailLink: 'Compare plan details',
    trialCta: 'Try 30 days free',
    noCommitment: 'No commitment',
  },
} as const;

const HOME_FAQ_COPY = {
  fr: {
    kicker: 'Questions fréquentes',
    h2: 'L’essentiel avant de démarrer',
    allFaqLink: 'Voir toutes les questions sur /tarifs',
  },
  de: {
    kicker: 'Häufige Fragen',
    h2: 'Das Wichtigste vor dem Start',
    allFaqLink: 'Alle Fragen auf /tarifs ansehen',
  },
  en: {
    kicker: 'Frequently asked questions',
    h2: 'Key answers before getting started',
    allFaqLink: 'See all questions on /tarifs',
  },
} as const;

const HOME_GUIDES_COPY = {
  fr: {
    heading: 'Nos derniers guides',
    viewAll: 'Voir tous les articles',
    readArticle: "Lire l'article",
  },
  de: {
    heading: 'Unsere neuesten Ratgeber',
    viewAll: 'Alle Artikel ansehen',
    readArticle: 'Artikel lesen',
  },
  en: {
    heading: 'Our latest guides',
    viewAll: 'View all articles',
    readArticle: 'Read article',
  },
} as const;

const STEP_ICONS = [QrCode, UserPlus, MessageSquare] as const;

const THREE_BENEFIT_ORDER = ['missed-calls', 'reviews', 'social'] as const;

const HOME_FAQ_IDS = [
  'combien-coute',
  'fin-essai',
  'changer-numero',
  'publie-a-ma-place',
  'hebergement-donnees',
] as const;

const BENEFIT_ICONS = {
  missedCalls: PhoneMissed,
  reviews: Star,
  social: Camera,
} as const;

export function HomePage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language].home;
  const benefitsCopy = HOME_BENEFITS_COPY[language];
  const radarCopy = HOME_RADAR_COPY[language];
  const teamCopy = HOME_TEAM_COPY[language];
  const homePricingCopy = HOME_PRICING_COPY[language];
  const faqCopy = HOME_FAQ_COPY[language];
  const guidesCopy = HOME_GUIDES_COPY[language];

  const starterSteps = getStarterPackSteps(language);
  const pricingPlans = getPricingPlans(language);
  const allFaq = getPricingFaq(language);
  const homeFaq = HOME_FAQ_IDS.map((id) => allFaq.find((item) => item.id === id)).filter(
    (item): item is (typeof allFaq)[number] => Boolean(item)
  );
  const latestGuides = getFeaturedLatestBlogArticles();

  const threeBenefits = THREE_BENEFIT_ORDER.map((id) =>
    copy.levers.find((lever) => lever.id === id)
  ).filter((item): item is (typeof copy.levers)[number] => Boolean(item));

  const [openFaqId, setOpenFaqId] = useState<string | null>(HOME_FAQ_IDS[0]);

  return (
    <div>
      {/* 1. PREMIER ÉCRAN (HERO) */}
      <section
        data-home-section="hero"
        className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-18 overflow-x-clip border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center rounded-xl border border-emerald-200 bg-emerald-50/95 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#047857]">
                <span>{copy.heroBadge}</span>
              </div>

              <h1 className="text-[clamp(1.95rem,3.4vw,3.15rem)] font-extrabold tracking-tight text-[#1E293B] leading-[1.09] text-balance">
                {copy.h1}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {copy.baseline}
              </p>

              <div className="space-y-3 pt-1">
                <div>
                  <Link
                    to="/#audit-gratuit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-semibold transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                  >
                    <span>{copy.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>

                <div>
                  <Link
                    to="/lancement"
                    onClick={() => trackReserveSpotClick('home_hero')}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 transition-colors"
                  >
                    {copy.heroTrialLink}
                  </Link>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                {copy.heroOfferLine}
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <HeroCompositeMockup />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3 BÉNÉFICES (APPELS MANQUÉS, AVIS GOOGLE, POSTS) */}
      <section
        data-home-section="benefits"
        className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#2563EB]">{benefitsCopy.kicker}</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] leading-[1.12] text-balance">
                {benefitsCopy.h2}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {benefitsCopy.subtitle}
              </p>
            </div>
            <Link
              to="/tarifs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <span>{benefitsCopy.allToolsLink}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {threeBenefits.map((lever) => {
              const Icon =
                BENEFIT_ICONS[lever.icon as keyof typeof BENEFIT_ICONS] ?? PhoneMissed;
              const isEssential = lever.tierId === 'essentiel';
              return (
                <article
                  key={lever.id}
                  className="group rounded-2xl border border-slate-200 bg-white hover:border-[#2563EB]/60 p-6 flex flex-col justify-between gap-5 transition-all hover:shadow-[0_16px_36px_-22px_rgba(37,99,235,0.28)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                          isEssential
                            ? 'bg-blue-50 border-blue-200/80 text-[#2563EB]'
                            : 'bg-emerald-50 border-emerald-200/80 text-[#047857]'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-md border whitespace-nowrap tabular-nums ${
                          isEssential
                            ? 'bg-[#F8FAFC] border-slate-200 text-[#1E293B]'
                            : 'bg-slate-900 border-slate-900 text-white'
                        }`}
                      >
                        {lever.tierLabel}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-extrabold text-[#1E293B] leading-snug">
                        <Link
                          to={lever.path}
                          className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:underline"
                        >
                          {lever.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{lever.description}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                    <p className="text-xs font-semibold text-[#047857] flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                      <span>{lever.proof}</span>
                    </p>
                    <Link
                      to={lever.path}
                      aria-label={`${copy.leversDiscoverPrefix} ${lever.title}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>
                        {copy.leversDiscoverPrefix} {lever.title}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. RADAR ET SON FORMULAIRE DIRECTEMENT SUR L'ACCUEIL (#audit-gratuit) */}
      <section
        id="audit-gratuit"
        data-home-section="radar"
        aria-labelledby="home-radar-heading"
        className="bg-white py-16 lg:py-22 border-b border-slate-200/80 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold text-[#047857]">{radarCopy.kicker}</p>
              <h2
                id="home-radar-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] leading-[1.12] text-balance"
              >
                {radarCopy.h2}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {radarCopy.body}
              </p>

              <ul className="space-y-3 pt-1">
                {radarCopy.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <RadarInlineForm />
            </div>
          </div>
        </div>
      </section>

      {/* 4. SITUATIONS EN BOUTIQUE */}
      <section
        data-home-section="situations"
        className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5 mb-10">
            <p className="text-sm font-semibold text-[#047857]">{copy.fieldCasesKicker}</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] leading-[1.12] text-balance">
              {copy.fieldCasesH2}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.fieldCasesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.fieldCases.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-[#047857]">
                      {copy.fieldCasesBadge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#1E293B] leading-snug">
                      {item.business}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.quote}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 space-y-2.5">
                  <p className="text-xs text-slate-600 flex items-start gap-2 leading-snug">
                    <Clock className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item.routine}</span>
                  </p>
                  <p className="text-xs font-semibold text-[#065F46] bg-emerald-50 border border-emerald-200/80 rounded-lg px-3 py-2 flex items-center gap-1.5">
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#10B981] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.resultTag}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AVIS TRANSFORMÉS EN POSTS */}
      <div data-home-section="reviews-to-posts">
        <ReviewToPostShowcase
          ctaHref="/avis-google-ia"
          className="bg-white py-16 lg:py-20 border-b border-slate-200/80"
        />
      </div>

      {/* 6. QR CODE COMPTOIR */}
      <section
        id="starter-pack"
        data-home-section="qr-counter"
        className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200/80 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_20px_50px_-32px_rgba(30,41,59,0.2)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 bg-white p-7 sm:p-10 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200/80">
                <StarterPackVisual />
              </div>

              <div className="lg:col-span-7 bg-[#F8FAFC]/60 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white shadow-2xs">
                    <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {copy.starterBadge}
                  </span>

                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] leading-[1.12] text-balance">
                    {copy.starterTitle}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {copy.starterSubtitle}
                  </p>
                </div>

                <ol className="space-y-3.5">
                  {starterSteps.map((item, idx) => {
                    const StepIcon = STEP_ICONS[idx] ?? QrCode;
                    return (
                      <li
                        key={item.step}
                        className="flex items-center gap-4 rounded-xl bg-white border border-slate-200/90 px-4 py-4 sm:px-5 shadow-[0_6px_18px_-12px_rgba(30,41,59,0.16)]"
                      >
                        <span className="text-2xl sm:text-3xl font-extrabold text-[#10B981] tabular-nums w-7 text-center shrink-0">
                          {item.step}
                        </span>

                        <span className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#1E293B] flex items-center justify-center shrink-0">
                          <StepIcon className="w-5 h-5" aria-hidden="true" />
                        </span>

                        <div className="min-w-0 space-y-0.5">
                          <h3 className="text-sm sm:text-base font-bold text-[#1E293B]">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-center text-xs sm:text-sm font-semibold text-[#065F46]">
                  {copy.starterBanner}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                  <Link
                    to="/tarifs"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                  >
                    {copy.starterLinkPricing}
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ÉQUIPE */}
      <section
        data-home-section="team"
        aria-label={teamCopy.kicker}
        className="bg-white border-b border-slate-200/80 py-14 lg:py-16"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="space-y-2.5 max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">{teamCopy.kicker}</p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E293B] text-balance">
                {teamCopy.heading}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{teamCopy.summary}</p>
            </div>

            <div className="pt-5 border-t border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">
                <div className="flex items-center gap-3.5">
                  <TeamAvatar
                    src="/images/olivier-pasquier.jpg"
                    webpSrc="/images/olivier-pasquier.webp"
                    alt={teamCopy.olivierAlt}
                    size="sm"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#1E293B]">Olivier Pasquier</p>
                    <p className="text-xs font-medium text-slate-600">{teamCopy.olivierRole}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <TeamAvatar
                    src="/images/mathieu-guillemot.jpg"
                    webpSrc="/images/mathieu-guillemot.webp"
                    alt={teamCopy.mathieuAlt}
                    size="sm"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#1E293B]">Mathieu Guillemot</p>
                    <p className="text-xs font-medium text-slate-600">{teamCopy.mathieuRole}</p>
                  </div>
                </div>
              </div>

              <Link
                to="/qui-sommes-nous"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors shrink-0 whitespace-nowrap"
              >
                {teamCopy.cta}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TARIFS EN CHF */}
      <section
        data-home-section="pricing"
        aria-labelledby="home-pricing-heading"
        className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200/80"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-10">
            <p className="text-sm font-semibold text-[#2563EB]">{homePricingCopy.kicker}</p>
            <h2
              id="home-pricing-heading"
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] text-balance"
            >
              {homePricingCopy.h2}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {homePricingCopy.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {pricingPlans.map((plan) => {
              const isPremium = plan.id === 'premium';
              return (
                <article
                  key={plan.id}
                  className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white ${
                    isPremium
                      ? 'border-2 border-[#2563EB] shadow-[0_20px_48px_-30px_rgba(37,99,235,0.32)]'
                      : 'border border-slate-200'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-[#1E293B]">{plan.name}</h3>
                      {plan.badgeLabel && (
                        <span className="inline-flex items-center rounded-md bg-blue-50 border border-blue-200 px-2.5 py-1 text-xs font-bold text-[#2563EB]">
                          {plan.badgeLabel}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600">{plan.objective}</p>

                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold text-[#1E293B] tabular-nums">
                          {plan.price}
                        </span>
                        <span className="text-sm font-medium text-slate-500">
                          {plan.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {plan.dailyPriceNote
                          ? `${plan.dailyPriceNote} · ${homePricingCopy.noCommitment}`
                          : homePricingCopy.noCommitment}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                      {plan.features.slice(0, 5).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <Check
                            className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <Link
                      to="/lancement"
                      onClick={() => trackReserveSpotClick(`home_pricing_${plan.id}`)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-bold transition-colors ${
                        isPremium
                          ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                          : 'bg-[#1E293B] hover:bg-slate-800 text-white'
                      }`}
                    >
                      <span>{homePricingCopy.trialCta}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/tarifs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
            >
              <span>{homePricingCopy.detailLink}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ (5 QUESTIONS ESSENTIELLES) */}
      <section
        id="faq"
        data-home-section="faq"
        aria-labelledby="home-faq-heading"
        className="bg-white py-16 lg:py-20 border-b border-slate-200/80"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2.5 mb-10">
            <p className="text-sm font-semibold text-[#2563EB]">{faqCopy.kicker}</p>
            <h2
              id="home-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]"
            >
              {faqCopy.h2}
            </h2>
          </div>

          <div className="space-y-3">
            {homeFaq.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  data-testid={`home-faq-item-${item.id}`}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`home-faq-panel-${item.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-bold text-[#1E293B] hover:bg-slate-100/70 transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`home-faq-panel-${item.id}`}
                      className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/tarifs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
            >
              <span>{faqCopy.allFaqLink}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. BLOG (NOS DERNIERS GUIDES) */}
      <section
        data-home-section="blog"
        aria-labelledby="home-latest-guides-heading"
        className="bg-[#F8FAFC] py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2
              id="home-latest-guides-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]"
            >
              {guidesCopy.heading}
            </h2>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
            >
              <span>{guidesCopy.viewAll}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {latestGuides.map((article) => (
              <article
                key={article.path}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden transition-colors hover:border-slate-300"
              >
                <Link
                  to={article.path}
                  className="block aspect-[16/9] bg-[#F8FAFC] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                >
                  <img
                    src={article.headerImage.src}
                    alt={article.headerImage.alt}
                    width={article.headerImage.width}
                    height={article.headerImage.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </Link>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-[#2563EB]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.datePublished}>{article.dateLabelFr}</time>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.readingTimeMinutes} min</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#1E293B] leading-snug">
                    <Link
                      to={article.path}
                      className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:underline"
                    >
                      {article.h1}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="pt-4 border-t border-slate-100">
                      <Link
                        to={article.path}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                      >
                        <span>{guidesCopy.readArticle}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
