import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import { getAdjacentFeatures } from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { trackReserveSpotClick } from '../lib/analytics';
import { Link } from '../components/Router';
import { ReviewGuides } from '../components/ReviewGuides';
import { GoogleProfileShowcase } from '../components/mockups/GoogleProfileShowcase';

const PILLAR_ICONS = [Calendar, Sparkles, Share2] as const;

export function GoogleProfilePage() {
  const { language } = useLanguage();
  const c = TRANSLATIONS[language].googleProfile;
  const featureNavCopy = TRANSLATIONS[language].featureTemplate;
  const { previous, next } = getAdjacentFeatures('/gestion-fiche-google', language);

  const [holidayOpen, setHolidayOpen] = useState(true);
  const [synced, setSynced] = useState(true);

  const handleToggleHoliday = () => {
    setHolidayOpen((prev) => !prev);
    setSynced(false);
  };

  return (
    <div>
      {/* 1. HERO SECTION — 2 COLONNES (TEXTE + APERÇU INTERACTIF FICHE GOOGLE) */}
      <section className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-18 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/95 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#047857]">
                <Store className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                <span>{c.badge}</span>
              </div>

              <h1 className="text-[clamp(1.9rem,3.2vw,2.95rem)] font-extrabold tracking-tight text-[#1E293B] leading-[1.1] text-balance">
                {c.h1}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {c.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/lancement"
                  onClick={() => trackReserveSpotClick('google_profile_hero')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  {c.primaryCta}
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl border border-[#1E293B] bg-white hover:bg-slate-50 text-[#1E293B] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  {c.secondaryCta}
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 pt-1">{c.trustLine}</p>
            </div>

            {/* Right column: Interactive Google Business Profile Card */}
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
                      {c.heroCard.browserUrl}
                    </div>
                    <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap shrink-0">
                      {c.heroCard.previewLabel}
                    </span>
                  </div>

                  {/* Top Navy Bar */}
                  <div className="bg-[#1E293B] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#10B981]">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold leading-snug">{c.heroCard.shopName}</p>
                      <p className="text-[11px] text-slate-300 leading-snug">{c.heroCard.shopSub}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[11px] font-bold whitespace-nowrap shrink-0">
                      <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {c.heroCard.mapsBadge}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 space-y-4">
                    {/* Score + Holiday Sync Split */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
                      {/* Completeness Score Ring */}
                      <div className="sm:col-span-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 flex flex-col items-center justify-center text-center gap-1.5">
                        <div className="relative w-16 h-16">
                          <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90" aria-hidden="true">
                            <circle
                              cx="32"
                              cy="32"
                              r="26"
                              fill="none"
                              stroke="#E2E8F0"
                              strokeWidth="6"
                            />
                            <circle
                              cx="32"
                              cy="32"
                              r="26"
                              fill="none"
                              stroke="#10B981"
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeDasharray={`${2 * Math.PI * 26 * 0.94} ${2 * Math.PI * 26}`}
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-[#1E293B] tabular-nums">
                            94%
                          </span>
                        </div>
                        <p className="text-[11px] font-bold text-[#1E293B] leading-tight">
                          {c.heroCard.scoreLabel}
                        </p>
                        <p className="text-[10px] font-semibold text-[#047857]">
                          {c.heroCard.scoreSub}
                        </p>
                      </div>

                      {/* Holiday Toggle Rows */}
                      <div className="sm:col-span-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 space-y-2.5">
                        <p className="text-[11px] font-bold text-[#1E293B]">
                          {c.heroCard.hoursHeading}
                        </p>

                        <div className="rounded-lg bg-white border border-slate-200 px-2.5 py-2 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={holidayOpen}
                              aria-label={c.heroCard.holiday1Label}
                              onClick={handleToggleHoliday}
                              className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors cursor-pointer ${
                                holidayOpen ? 'bg-[#10B981]' : 'bg-slate-300'
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transform transition-transform mt-0.5 ${
                                  holidayOpen ? 'translate-x-4.5' : 'translate-x-0.5'
                                }`}
                              />
                            </button>
                            <span className="text-xs font-semibold text-[#1E293B] leading-tight">
                              {c.heroCard.holiday1Label}
                            </span>
                          </div>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${
                              holidayOpen
                                ? 'bg-emerald-50 text-[#047857] border border-emerald-200'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {holidayOpen ? c.heroCard.holiday1Open : c.heroCard.holiday1Closed}
                          </span>
                        </div>

                        <div className="rounded-lg bg-white border border-slate-200 px-2.5 py-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-700 leading-tight">
                            {c.heroCard.holiday2Label}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600 whitespace-nowrap shrink-0">
                            {c.heroCard.holiday2Closed}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* AI Description Box */}
                    <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#2563EB]">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {c.heroCard.descLabel}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 tabular-nums">
                          {c.heroCard.descChars}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 bg-white rounded-lg border border-slate-200/90 p-2.5 leading-relaxed">
                        {c.heroCard.descSample}
                      </p>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setSynced(true)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            synced
                              ? 'bg-[#10B981] text-white hover:bg-[#059669]'
                              : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {synced ? c.heroCard.syncedBtn : c.heroCard.syncBtn}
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

      {/* 2. LES 3 BLOCS DE FONCTIONNALITÉS CONCRÈTES */}
      <section className="bg-[#F8FAFC] border-y border-slate-200/80 py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#2563EB]">{c.pillarsKicker}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B] leading-tight text-balance">
              {c.pillarsH2}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? MapPin;
              return (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-4 shadow-[0_12px_30px_-24px_rgba(30,41,59,0.2)]"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/70 text-[#2563EB] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-[#047857] whitespace-nowrap">
                        {pillar.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#1E293B] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DÉMO INTERACTIVE PC + GOOGLE MAPS MOBILE */}
      <section className="bg-white py-14 lg:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GoogleProfileShowcase />
        </div>
      </section>

      {/* 4. ENCART OFFRE ESSENTIEL & PREMIUM + CTA FINAL */}
      <section className="bg-[#F8FAFC] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm font-semibold text-[#2563EB]">{c.whyKicker}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight text-balance">
              {c.whyTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{c.whyBody}</p>
            <ul className="space-y-2.5 pt-1">
              {c.whyBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#1E293B] font-medium"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl border-2 border-[#2563EB] bg-white p-7 sm:p-8 space-y-4 shadow-[0_20px_48px_-28px_rgba(37,99,235,0.28)]">
            <p className="text-xs font-bold text-[#047857] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              {c.offerKicker}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B]">{c.offerTitle}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{c.offerBody}</p>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[#1E293B]">
              <li className="rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 flex items-start gap-2">
                <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c.offerEssentielLine}</span>
              </li>
              <li className="rounded-xl bg-blue-50/50 border border-blue-200/80 px-3.5 py-2.5 flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c.offerPremiumLine}</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/lancement"
                onClick={() => trackReserveSpotClick('google_profile_offer')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                {c.primaryCta}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-[#1E293B] bg-white hover:bg-slate-50 text-[#1E293B] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                {c.secondaryCta}
              </Link>
            </div>

            <p className="text-xs text-slate-500 pt-1">{c.offerFoot}</p>
          </div>
        </div>
      </section>

      <ReviewGuides />

      {/* 5. NAVIGATION ENTRE FONCTIONNALITÉS */}
      <section className="bg-white border-t border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <Link
            to={previous.path}
            className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-[#2563EB]/60 px-4 py-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-500">
                {featureNavCopy.moduleLabel} {previous.number}
              </p>
              <p className="text-sm font-bold text-[#1E293B] truncate">{previous.shortTitle}</p>
            </div>
          </Link>

          <Link
            to={next.path}
            className="inline-flex items-center justify-end gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-[#2563EB]/60 px-4 py-3 transition-colors text-right"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-500">
                {featureNavCopy.moduleLabel} {next.number}
              </p>
              <p className="text-sm font-bold text-[#1E293B] truncate">{next.shortTitle}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
