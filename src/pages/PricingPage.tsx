import type { Language } from '../config/siteConfig';
import { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageSquare,
  Minus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  getPricingComparisonRows,
  getPricingFaq,
  getPricingPlans,
} from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { trackReserveSpotClick } from '../lib/analytics';
import { PaybackCalculator } from '../components/PaybackCalculator';
import { Link } from '../components/Router';

/** Gardé dans le code pour réactiver facilement le paiement direct Stripe plus tard. */
const SHOW_DIRECT_CHECKOUT = false;

const TRIAL_END_COPY = {
  fr: "Au bout de 30 jours, tout s'arrête. Si Komero vous a servi, nous vous envoyons un lien pour continuer. Sinon, vous n'avez rien à faire.",
  de: 'Nach 30 Tagen endet alles automatisch. Wenn Ihnen Komero geholfen hat, schicken wir Ihnen einen Link zum Weitermachen. Sonst müssen Sie nichts tun.',
  en: 'After 30 days, everything stops. If Komero was useful to you, we send you a link to continue. Otherwise, you have nothing to do.',
} as const;

const FRANCE_PRICING_LABEL = {
  fr: 'Votre commerce est en France ? Voir les tarifs en euros',
  de: 'Ihr Geschäft ist in Frankreich? Preise in Euro ansehen',
  en: 'Is your shop in France? See prices in euros',
} as const;

const DIRECT_PAYMENT_LABEL = {
  fr: 'Déjà décidé ? Payer directement',
  de: 'Schon entschieden? Direkt bezahlen',
  en: 'Already decided? Pay directly',
} as const;

const CGV_REMINDER_LABEL = {
  fr: 'Cochez d’abord la case des Conditions Générales de Vente, puis cliquez de nouveau.',
  de: 'Bitte akzeptieren Sie zuerst die AGB und klicken Sie dann erneut.',
  en: 'Please accept the Terms of Sale first, then click again.',
} as const;

const CHATGPT_COPY: Record<Language, { title: string; text: readonly string[] }> = {
  fr: {
    title: 'Et ChatGPT, gratuitement\u00a0?',
    text: [
      'ChatGPT écrit très bien une réponse, si vous allez chercher l’avis, lui expliquez votre boutique, puis recopiez le texte sur Google. Si vous le faites chaque semaine, continuez.',
      'Komero s’occupe du reste. Il voit l’avis arriver, prépare la réponse et la publie après votre accord. Il fait de même pour Instagram, Facebook et vos horaires. Avec Premium, il écrit au client que vous n’avez pas pu prendre au téléphone.',
      'Et quand quelque chose coince, vous nous appelez.',
    ],
  },
  de: {
    title: 'Und ChatGPT, gratis?',
    text: [
      'ChatGPT schreibt gute Antworten, wenn Sie die Bewertung holen, Ihren Laden erklären und den Text danach auf Google einfügen. Wenn Sie das jede Woche tun, bleiben Sie dabei.',
      'Komero übernimmt den Rest. Es sieht die Bewertung, bereitet die Antwort vor und veröffentlicht sie nach Ihrer Freigabe. Ebenso bei Instagram, Facebook und Ihren Öffnungszeiten. Mit Premium schreibt es dem Kunden, dessen Anruf Sie nicht annehmen konnten.',
      'Und wenn etwas klemmt, rufen Sie uns an.',
    ],
  },
  en: {
    title: 'What about ChatGPT, for free?',
    text: [
      'ChatGPT writes a good reply, if you fetch the review, explain your shop, then paste the text into Google. If you do that every week, carry on.',
      'Komero takes care of the rest. It sees the review come in, drafts the reply and publishes it once you approve. It does the same for Instagram, Facebook and your hours. With Premium, it writes to the customer whose call you could not take.',
      'And when something gets stuck, you call us.',
    ],
  },
};

export function PricingPage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language].pricing;
  const pricingPlans = getPricingPlans(language);
  const comparisonRows = getPricingComparisonRows(language);
  const pricingFaq = getPricingFaq(language);

  const [directCgvAccepted, setDirectCgvAccepted] = useState(false);
  const [cgvReminder, setCgvReminder] = useState(false);
  const cgvCheckboxRef = useRef<HTMLInputElement>(null);

  /** Bouton cliqué sans les CGV : on explique et on place le curseur sur la case. */
  const remindCgv = () => {
    setCgvReminder(true);
    cgvCheckboxRef.current?.focus();
  };
  const [openFaqId, setOpenFaqId] = useState<string | null>(pricingFaq[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* 1. EN-TÊTE TARIFS CHF & ESSAI GRATUIT */}
      <section className="bg-white pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-sm font-semibold text-[#2563EB]">{copy.kicker}</p>
            <h1 className="text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold tracking-tight text-[#1E293B] leading-[1.1] text-balance">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{copy.subtitle}</p>
          </div>

          <div className="max-w-4xl mx-auto mt-8 rounded-xl border border-emerald-200 bg-emerald-50/90 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#10B981] shrink-0" aria-hidden="true" />
              <p className="text-sm sm:text-base font-bold text-[#065F46]">{copy.launchBanner}</p>
            </div>
            <Link
              to="/lancement"
              onClick={() => trackReserveSpotClick('pricing_banner')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>{copy.trialCardCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. COMPARATIF 2 COLONNES CHF + CASE CGV INDÉPENDANTE DANS CHAQUE CARTE */}
      <section className="bg-[#F8FAFC] py-12 lg:py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* 2-Column CHF Pricing Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            {pricingPlans.map((plan) => (
              <article
                key={plan.id}
                className={`rounded-2xl p-7 sm:p-9 flex flex-col justify-between bg-white ${
                  plan.popular
                    ? 'border-2 border-[#2563EB] shadow-[0_24px_60px_-28px_rgba(37,99,235,0.28)]'
                    : 'border border-slate-200'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#2563EB]">{plan.objective}</p>
                      <h2 className="text-2xl font-extrabold text-[#1E293B] mt-1">{plan.name}</h2>
                    </div>
                    {plan.badgeLabel && (
                      <span className="px-3 py-1 rounded-md bg-[#10B981] text-white text-xs font-bold whitespace-nowrap shrink-0">
                        {plan.badgeLabel}
                      </span>
                    )}
                  </div>

                  <div className="border-y border-slate-200/80 py-5 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-extrabold text-[#1E293B] tabular-nums">
                          {plan.price}
                        </span>
                        <span className="text-sm font-medium text-slate-500">{plan.period}</span>
                      </div>
                      <span className="text-xs font-bold text-[#047857] bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                        {copy.trialBadge}
                      </span>
                    </div>
                    {plan.dailyPriceNote && (
                      <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
                        {plan.dailyPriceNote}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
                    {plan.features.map((feat, idx) => {
                      const targetPath = plan.featureLinks?.[idx];
                      return (
                        <li key={feat} className="flex items-start gap-3">
                          <Check
                            className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          {targetPath ? (
                            <Link
                              to={targetPath}
                              className="text-slate-700 hover:text-[#2563EB] underline decoration-slate-300 hover:decoration-[#2563EB] underline-offset-4 transition-colors"
                            >
                              {feat}
                            </Link>
                          ) : (
                            <span>{feat}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Bouton principal : Essayer 30 jours gratuitement -> /lancement */}
                <div className="pt-8 space-y-2.5">
                  <Link
                    to="/lancement"
                    onClick={() => trackReserveSpotClick(`pricing_${plan.id}`)}
                    data-plan-trial-cta={plan.id}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                  >
                    <span>{copy.trialCardCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <p className="text-center text-sm font-semibold text-[#047857]">{copy.trialCardNote}</p>
                  {SHOW_DIRECT_CHECKOUT && (
                    <p className="text-center text-sm">
                      <a
                        href="#paiement-direct"
                        data-direct-link={plan.id}
                        className="inline-block py-1 font-semibold text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8]"
                      >
                        {DIRECT_PAYMENT_LABEL[language]}
                      </a>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-2.5 text-center max-w-3xl mx-auto">
            <p
              data-testid="pricing-trial-end-note"
              className="text-sm sm:text-base text-[#1E293B] font-semibold leading-relaxed"
            >
              {TRIAL_END_COPY[language]}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 font-medium flex flex-wrap items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
              <span>{copy.reassuranceStripe}</span>
            </p>
            <p className="text-xs text-slate-500">{copy.vatNote}</p>
          </div>

          <div className="max-w-5xl mx-auto pt-4">
            <PaybackCalculator />
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 gap-4 pt-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-[#1E293B]">
              {CHATGPT_COPY[language].title}
            </h2>
            <div className="space-y-3 text-base sm:text-lg leading-relaxed text-slate-700">
              {CHATGPT_COPY[language].text.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          {/* TABLEAU COMPARATIF LIGNE PAR LIGNE */}
          <div className="max-w-5xl mx-auto pt-4 space-y-5">
            <div className="text-center space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                {copy.comparisonKicker}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E293B]">
                {copy.comparisonH2}
              </h2>
            </div>

            {/* Téléphone : une carte par ligne, les deux formules visibles ensemble. */}
            <ul data-testid="comparison-mobile" className="sm:hidden divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {comparisonRows.map((row) => (
                <li key={row.id} className="p-4 space-y-2 text-base">
                  <p className="font-bold text-[#1E293B]">{row.label}</p>
                  <dl className="grid grid-cols-2 gap-3">
                    {([[copy.comparisonEssentielCol, row.essentiel], [copy.comparisonPremiumCol, row.premium]] as const).map(
                      ([name, value]) => (
                        <div key={name}>
                          <dt className="text-[15px] font-semibold text-slate-600">{name}</dt>
                          <dd className="text-[#1E293B]">
                            {typeof value === 'string'
                              ? value
                              : value
                                ? copy.comparisonIncluded
                                : copy.comparisonNotIncluded}
                          </dd>
                        </div>
                      )
                    )}
                  </dl>
                </li>
              ))}
            </ul>

            <div className="hidden sm:block rounded-2xl border border-slate-200 bg-white overflow-x-auto shadow-[0_12px_32px_-24px_rgba(30,41,59,0.2)]">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8FAFC]">
                    <th
                      scope="col"
                      className="py-4 px-5 text-xs sm:text-sm font-bold text-[#1E293B]"
                    >
                      {copy.comparisonFeatureCol}
                    </th>
                    <th
                      scope="col"
                      className="py-4 px-4 text-center text-xs sm:text-sm font-bold text-[#1E293B] whitespace-nowrap tabular-nums"
                    >
                      {copy.comparisonEssentielCol}
                    </th>
                    <th
                      scope="col"
                      className="py-4 px-4 text-center text-xs sm:text-sm font-bold text-[#2563EB] bg-blue-50/50 whitespace-nowrap tabular-nums"
                    >
                      {copy.comparisonPremiumCol}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-xs sm:text-sm">
                  {comparisonRows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                      <th scope="row" className="py-3.5 px-5 font-medium text-[#1E293B]">
                        {row.path ? (
                          <Link
                            to={row.path}
                            className="hover:text-[#2563EB] underline decoration-slate-300 hover:decoration-[#2563EB] underline-offset-4 transition-colors"
                          >
                            {row.label}
                          </Link>
                        ) : (
                          row.label
                        )}
                      </th>
                      <td className="py-3.5 px-4 text-center">
                        {typeof row.essentiel === 'string' ? (
                          <span className="inline-flex items-center rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-xs font-bold text-[#047857] whitespace-nowrap">
                            {row.essentiel}
                          </span>
                        ) : row.essentiel ? (
                          <span className="inline-flex items-center justify-center">
                            <Check
                              className="w-5 h-5 text-[#10B981]"
                              aria-label={copy.comparisonIncluded}
                            />
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center">
                            <Minus
                              className="w-4 h-4 text-slate-300"
                              aria-label={copy.comparisonNotIncluded}
                            />
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center bg-blue-50/30">
                        {typeof row.premium === 'string' ? (
                          <span className="inline-flex items-center rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-xs font-bold text-[#047857] whitespace-nowrap">
                            {row.premium}
                          </span>
                        ) : row.premium ? (
                          <span className="inline-flex items-center justify-center">
                            <Check
                              className="w-5 h-5 text-[#10B981]"
                              aria-label={copy.comparisonIncluded}
                            />
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center">
                            <Minus
                              className="w-4 h-4 text-slate-300"
                              aria-label={copy.comparisonNotIncluded}
                            />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ TARIFAIRE & ENGAGEMENT */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2.5 mb-10">
            <p className="text-sm font-semibold text-[#2563EB]">{copy.faqKicker}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
              {copy.faqH2}
            </h2>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
            {pricingFaq.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`pricing-faq-${item.id}`}
                      onClick={() => toggleFaq(item.id)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                    >
                      <span className="text-base font-bold text-[#1E293B]">{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#2563EB]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`pricing-faq-${item.id}`}
                      className="px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 4. ENCART D'AIDE -> /contact */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#1E293B] flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#1E293B]">{copy.helpTitle}</h3>
                <p className="text-sm text-slate-600">{copy.helpBody}</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#1E293B] bg-white hover:bg-slate-50 text-[#1E293B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {copy.helpCta}
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-6 text-center text-xs sm:text-sm text-slate-600">
            <a
              href="https://www.komero.fr/tarifs"
              hrefLang="fr-FR"
              data-testid="pricing-france-site"
              className="font-semibold text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8]"
            >
              {FRANCE_PRICING_LABEL[language]}
            </a>
          </p>

          {/* 5. BLOC DISCRET PAIEMENT DIRECT STRIPE (CONSERVÉ DANS LE CODE, NON AFFICHÉ) */}
          {SHOW_DIRECT_CHECKOUT && (
            <div
              id="paiement-direct"
              data-testid="direct-checkout-block"
              className="scroll-mt-28 mt-10 rounded-2xl border border-slate-200/90 bg-[#F8FAFC]/80 p-6 sm:p-7 space-y-5"
            >
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#1E293B]">
                  {copy.directCheckoutTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {copy.directCheckoutSubtitle}
                </p>
              </div>

              <div
                className={`rounded-xl border p-3.5 transition-colors ${
                  directCgvAccepted
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : cgvReminder
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-slate-200 bg-white'
                }`}
              >
                <label
                  htmlFor="cgv-consent-direct"
                  className="flex items-start gap-3 cursor-pointer select-none"
                >
                  <input
                    ref={cgvCheckboxRef}
                    id="cgv-consent-direct"
                    type="checkbox"
                    checked={directCgvAccepted}
                    onChange={(e) => {
                      setDirectCgvAccepted(e.target.checked);
                      setCgvReminder(false);
                    }}
                    className="mt-0.5 h-4.5 w-4.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB] shrink-0 cursor-pointer"
                  />
                  <span className="text-xs sm:text-sm text-[#1E293B] leading-snug">
                    {copy.cgvPrefix.trim()}{' '}
                    <Link
                      to="/cgv"
                      className="font-semibold text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8]"
                    >
                      {copy.cgvLinkText}
                    </Link>
                    {copy.cgvSuffix}
                  </span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pricingPlans.map((plan) =>
                  directCgvAccepted ? (
                    <a
                      key={plan.id}
                      href={plan.stripeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-plan-cta={plan.id}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#1E293B] bg-white hover:bg-slate-50 text-[#1E293B] text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E293B]"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={remindCgv}
                      data-plan-cta={plan.id}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#1E293B] bg-white hover:bg-slate-50 text-[#1E293B] text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E293B]"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  )
                )}
              </div>

              <p
                role="status"
                className={cgvReminder ? 'text-sm font-semibold text-amber-800' : 'text-xs text-slate-500'}
              >
                {cgvReminder ? CGV_REMINDER_LABEL[language] : directCgvAccepted ? copy.stripeRedirectNote : copy.stripeLockedNote}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
