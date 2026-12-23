import { CheckCircle2, MessageSquare, PhoneMissed } from 'lucide-react';
import { ASSETS } from '../../data/komeroContent';
import { useLanguage } from '../../i18n/LanguageContext';
import { MOCKUP_TRANSLATIONS } from '../../i18n/mockupTranslations';

export function HeroCompositeMockup() {
  const { language } = useLanguage();
  const copy = MOCKUP_TRANSLATIONS[language].hero;

  return (
    <figure
      aria-label={copy.mobileAria}
      data-testid="hero-mobile-mockup"
      className="flex flex-col items-center"
    >
      <div className="w-full max-w-[316px] sm:max-w-[336px] rounded-[2.4rem] bg-[#020617] p-2.5 shadow-[0_28px_60px_-18px_rgba(15,23,42,0.45)] ring-1 ring-slate-700/90">
        {/* Top notch bar */}
        <div className="rounded-[1.85rem] bg-[#0F172A] text-white overflow-hidden select-none">
          <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[11px] text-slate-400">
            <span className="font-semibold tabular-nums text-slate-200">{copy.missedCallTime}</span>
            <span className="w-16 h-4 rounded-full bg-[#020617] border border-slate-800" aria-hidden="true" />
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-bold text-emerald-300">
              {copy.exampleBadge}
            </span>
          </div>

          {/* App header */}
          <div className="px-4 py-3 border-b border-slate-800/90 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={ASSETS.logoIcon}
                alt="Komero"
                loading="eager"
                decoding="async"
                className="w-7 h-7 rounded-lg object-contain shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{copy.shopName}</p>
                <p className="text-[11px] text-slate-400 truncate">{copy.lineLabel}</p>
              </div>
            </div>
          </div>

          {/* Missed call + automatic SMS flow */}
          <div className="p-4 space-y-3">
            {/* Missed call alert */}
            <div className="rounded-xl bg-[#1E293B] border border-rose-500/35 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-300">
                  <PhoneMissed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {copy.missedCallLabel}
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {copy.missedCallTime}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-200 font-medium">{copy.callerName}</p>
            </div>

            {/* Automatic SMS sent */}
            <div className="rounded-xl bg-[#2563EB] p-3.5 text-white shadow-sm">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-100">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>{copy.autoSmsStatus}</span>
              </div>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-white">
                {copy.autoSmsBody}
              </p>
            </div>

            {/* Customer reply */}
            <div className="rounded-xl bg-[#1E293B] border border-slate-700/80 p-3">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                  <MessageSquare className="w-3 h-3 shrink-0" aria-hidden="true" />
                  {copy.customerReplyLabel}
                </span>
                <span className="tabular-nums">{copy.customerReplyTime}</span>
              </div>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-100">
                {copy.customerReplyBody}
              </p>
            </div>
          </div>

          <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800 text-center">
            <p className="text-[11px] text-slate-400">{copy.footerNote}</p>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 text-xs text-slate-500 text-center max-w-[320px]">
        {copy.mobileCaption}
      </figcaption>
    </figure>
  );
}
