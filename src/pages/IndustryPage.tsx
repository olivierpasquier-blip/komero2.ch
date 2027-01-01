import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Croissant,
  Gift,
  MapPin,
  Scissors,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  Wine,
  XCircle,
} from 'lucide-react';
import { Link } from '../components/Router';
import { ReviewGuides } from '../components/ReviewGuides';
import {
  getIndustryList,
  type IndustryIconId,
  type IndustryRoutePath,
} from '../i18n/industryTranslations';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { trackReserveSpotClick } from '../lib/analytics';

const INDUSTRY_ICONS: Record<IndustryIconId, typeof Croissant> = {
  bakery: Croissant,
  salon: Scissors,
  restaurant: UtensilsCrossed,
  wine: Wine,
  retail: ShoppingBag,
};

export function IndustryPage({ path }: { path: IndustryRoutePath }) {
  const { language } = useLanguage();
  const bundle = TRANSLATIONS[language].industries;
  const ui = bundle.ui;
  const copy = bundle.items[path];
  const Icon = INDUSTRY_ICONS[copy.icon];

  const [activeActionIdx, setActiveActionIdx] = useState(0);
  const [completedActionIds, setCompletedActionIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string>(copy.faqs[0].id);

  useEffect(() => {
    setActiveActionIdx(0);
    setCompletedActionIds({});
    setOpenFaqId(copy.faqs[0].id);
  }, [path, language, copy.faqs]);

  const activeAction = copy.mockup.actions[activeActionIdx] ?? copy.mockup.actions[0];
  const isActionDone = Boolean(completedActionIds[activeAction.id]);

  const otherIndustries = getIndustryList(language).filter((item) => item.path !== path);

  const handleCompleteAction = () => {
    setCompletedActionIds((prev) => ({
      ...prev,
      [activeAction.id]: true,
    }));
  };

  return (
    <div>
      {/* 1. HERO SECTION — 2 COLUMNS */}
      <section className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-slate-200/80 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column: Value prop + Double CTA */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/95 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#047857]">
                <Icon className="w-4 h-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                <span>{copy.badge}</span>
              </div>

              <h1 className="text-[clamp(1.9rem,3.1vw,2.95rem)] font-extrabold tracking-tight text-[#1E293B] leading-[1.09] text-balance">
                {copy.h1}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {copy.subtitle}
              </p>

              <ul className="flex flex-wrap items-center gap-2 pt-0.5">
                {copy.heroHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#1E293B]"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#10B981] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <Link
                  to="/lancement"
                  onClick={() => trackReserveSpotClick(`industry_hero_${copy.icon}`)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                >
                  <span>{ui.startCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/#audit-gratuit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#1E293B] hover:bg-slate-50 bg-white text-[#1E293B] text-sm sm:text-base font-semibold transition-colors sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E293B]"
                >
                  <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ui.radarCta}</span>
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 pt-1">{copy.trustLine}</p>
            </div>

            {/* Right column: Interactive Komero Industry Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-gradient-to-br from-slate-50 via-blue-50/50 to-emerald-50/50 border border-slate-200/80 p-4 sm:p-5">
                <div className="rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
                  {/* Browser Chrome */}
                  <div className="bg-slate-100 border-b border-slate-200 px-3.5 py-2 flex items-center gap-2">
                    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    </div>
                    <div className="flex-1 min-w-0 bg-white border border-slate-200 rounded-md px-2.5 py-0.5 text-[11px] font-medium text-slate-600 truncate">
                      {copy.mockup.browserUrl}
                    </div>
                    <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap shrink-0">
                      {ui.previewBadge}
                    </span>
                  </div>

                  {/* Top Navy Shop Bar */}
                  <div className="bg-[#1E293B] text-white px-4 py-3.5 flex flex-wrap items-center justify-between gap-2.5 border-b-2 border-[#10B981]">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold leading-snug flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                        <span>{copy.mockup.shopName}</span>
                      </p>
                      <p className="text-[11px] text-slate-300 leading-snug mt-0.5">
                        {copy.mockup.shopMeta}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10px] font-bold whitespace-nowrap">
                        {copy.mockup.kpiA}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-blue-500/20 border border-blue-400/35 text-blue-200 text-[10px] font-bold whitespace-nowrap">
                        {copy.mockup.kpiB}
                      </span>
                    </div>
                  </div>

                  {/* Scenario Tabs */}
                  <div className="p-4 sm:p-5 space-y-4">
                    <div
                      role="tablist"
                      aria-label={copy.name}
                      className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F8FAFC] border border-slate-200"
                    >
                      {copy.mockup.actions.map((action, index) => {
                        const selected = index === activeActionIdx;
                        return (
                          <button
                            key={action.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveActionIdx(index)}
                            className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer text-center ${
                              selected
                                ? 'bg-[#2563EB] text-white shadow-xs'
                                : 'text-slate-600 hover:text-[#1E293B] hover:bg-white'
                            }`}
                          >
                            {action.tabLabel}
                          </button>
                        );
                      })}
                    </div>

                    {/* Customer Event Box */}
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-bold text-[#1E293B]">
                            {activeAction.customerName}
                          </span>
                          {activeAction.id === 'review-reply' && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-600">
                              {language === 'fr'
                                ? 'Exemple d’avis'
                                : language === 'de'
                                  ? 'Beispielbewertung'
                                  : 'Sample review'}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-semibold text-slate-500 inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#2563EB]" aria-hidden="true" />
                          {activeAction.timestamp}
                        </span>
                      </div>
                      <p className="text-[11px] font-semibold text-slate-500">
                        {activeAction.incomingLabel}
                      </p>
                      <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed bg-white rounded-lg border border-slate-200/90 px-3 py-2">
                        {activeAction.incomingText}
                      </p>
                    </div>

                    {/* Komero AI Draft + 1-Click Validation */}
                    <div className="rounded-xl border border-blue-200/90 bg-blue-50/45 p-3.5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#2563EB]">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {activeAction.aiDraftLabel}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-blue-200 text-[#1E293B]">
                          {activeAction.channelTag}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white rounded-lg border border-slate-200 px-3 py-2.5">
                        {activeAction.aiDraftText}
                      </p>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-0.5">
                        <span className="text-[11px] text-slate-500 leading-snug">
                          {isActionDone ? activeAction.doneSubtext : activeAction.metaNote}
                        </span>
                        <button
                          type="button"
                          onClick={handleCompleteAction}
                          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isActionDone
                              ? 'bg-[#10B981] text-white'
                              : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                          }`}
                        >
                          {isActionDone ? (
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>{isActionDone ? activeAction.ctaDone : activeAction.ctaIdle}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3 MOMENTS CLÉS DU QUOTIDIEN (AVANT / APRÈS EN 2 MIN/JOUR) */}
      <section className="bg-[#F8FAFC] py-16 lg:py-22 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5 mb-10 lg:mb-12">
            <p className="text-sm font-semibold text-[#2563EB]">{ui.momentsKicker}</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] leading-[1.12] text-balance">
              {copy.momentsHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.momentsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {copy.moments.map((moment) => (
              <article
                key={moment.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5 shadow-[0_12px_30px_-24px_rgba(30,41,59,0.2)]"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] bg-blue-50 border border-blue-200/80 rounded-md px-2.5 py-1">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {moment.timeBadge}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 rounded-md px-2.5 py-1">
                      {moment.toolBadge}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#1E293B] leading-snug">
                    {moment.title}
                  </h3>

                  <div className="space-y-3">
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        {ui.beforeLabel}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {moment.beforeText}
                      </p>
                    </div>

                    <div className="rounded-xl bg-emerald-50/75 border border-emerald-200/90 p-3.5 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-[#047857] flex items-center gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#10B981] shrink-0"
                          aria-hidden="true"
                        />
                        {ui.afterLabel}
                      </p>
                      <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed">
                        {moment.afterText}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-semibold text-[#065F46] bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                  <span>{moment.resultTag}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OFFRE CHF, STARTER PACK CONTACTS & AVIS GOOGLE + RADAR QUARTIER */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-[#2563EB] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-32px_rgba(37,99,235,0.28)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#047857]">
                  <Gift className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                  <span>{ui.offerKicker}</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B] leading-tight text-balance">
                  {ui.offerTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {ui.offerBody}
                </p>

                <ul className="space-y-2.5 pt-1">
                  <li className="rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3 text-xs sm:text-sm text-[#1E293B] flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{ui.offerEssentielLine}</span>
                  </li>
                  <li className="rounded-xl bg-blue-50/60 border border-blue-200/80 px-4 py-3 text-xs sm:text-sm text-[#1E293B] flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{ui.offerPremiumLine}</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-4">
                <p className="text-sm font-medium text-[#1E293B] leading-relaxed">
                  {ui.offerRadarNote}
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    to="/lancement"
                    onClick={() => trackReserveSpotClick(`industry_offer_${copy.icon}`)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{ui.startCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/#audit-gratuit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#1E293B] bg-white hover:bg-slate-50 text-[#1E293B] text-sm font-semibold transition-colors"
                  >
                    <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{ui.radarCta}</span>
                  </Link>
                </div>
                <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                  <span>{ui.offerFoot}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ SPÉCIFIQUE AU MÉTIER (3 QUESTIONS + JSON-LD FAQPage) */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <p className="text-sm font-semibold text-[#2563EB]">{ui.faqKicker}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B] text-balance">
              {ui.faqHeading}
            </h2>
          </div>

          <div className="space-y-3">
            {copy.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#1E293B] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="px-5 sm:px-6 pb-5 pt-0 text-sm text-slate-600 leading-relaxed border-t border-slate-100"
                    >
                      <p className="pt-3.5">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. AUTRES MÉTIERS EN SUISSE (MAILLAGE INTERNE SEO) */}
      <section className="bg-white py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#047857]">{ui.otherIndustriesKicker}</p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E293B]">
                {ui.otherIndustriesHeading}
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
            >
              <span>
                {language === 'de'
                  ? 'Unsere Praxisratgeber'
                  : language === 'en'
                    ? 'Our practical guides'
                    : 'Nos guides pratiques'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherIndustries.map((item) => {
              const OtherIcon = INDUSTRY_ICONS[item.icon];
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group rounded-2xl border border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-[#2563EB]/60 p-5 flex flex-col justify-between gap-4 transition-all"
                >
                  <div className="space-y-2.5">
                    <span className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/80 text-[#2563EB] flex items-center justify-center">
                      <OtherIcon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-extrabold text-[#1E293B] group-hover:text-[#2563EB] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.shortSubtitle}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                    <span>{ui.discoverLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ReviewGuides className="bg-[#F8FAFC]" />
    </div>
  );
}
