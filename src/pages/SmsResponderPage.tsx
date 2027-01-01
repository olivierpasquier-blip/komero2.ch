import { useState } from 'react';
import { ChevronDown, Clock, Inbox, MessageSquare, PhoneMissed } from 'lucide-react';
import { ASSETS, getSmsResponderFaq } from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { ResilientImage } from '../components/DeviceFrames';
import { FeaturePageTemplate } from '../components/FeaturePageTemplate';
import { SmsResponderMockup } from '../components/mockups/SmsResponderMockup';

const BULLET_ICONS = [PhoneMissed, Inbox, MessageSquare, Clock] as const;

const FAQ_HEADING = {
  fr: { kicker: 'Questions fréquentes', title: 'Comment fonctionne le SMS sur votre ligne' },
  de: { kicker: 'Häufige Fragen', title: 'So funktioniert die SMS mit Ihrer Nummer' },
  en: { kicker: 'Frequently asked questions', title: 'How missed-call SMS works on your line' },
} as const;

const PHOTO_ALT = {
  fr: 'Téléphone qui sonne sur le comptoir d’un bistrot en plein service',
  de: 'Klingelndes Telefon auf der Theke eines Bistros mitten im Service',
  en: 'Phone ringing on a bistro counter during service',
} as const;

export function SmsResponderPage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language].featurePages['/repondeur-sms'];
  const faqItems = getSmsResponderFaq(language);
  const faqHeading = FAQ_HEADING[language];
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <FeaturePageTemplate
      currentPath="/repondeur-sms"
      moduleNumber={copy.moduleNumber}
      tierLabel={copy.tierLabel}
      tierNote={copy.tierNote}
      headline={copy.headline}
      subtitle={copy.subtitle}
      problemTitle={copy.problemTitle}
      problemPoints={copy.problemPoints}
      solutionTitle={copy.solutionTitle}
      solutionPoints={copy.solutionPoints}
      heroVisual={
        <img
          src="/assets/komero-appel-manque-comptoir.jpg"
          alt={PHOTO_ALT[language]}
          decoding="async"
          className="w-full aspect-[4/3] object-cover rounded-2xl bg-slate-100"
        />
      }
      mockup={<SmsResponderMockup />}
    >
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <ResilientImage
                  src={ASSETS.hairSalon}
                  alt={copy.fieldImageAlt}
                  loading="lazy"
                  className="w-full h-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold text-[#047857]">{copy.fieldKicker}</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
                {copy.fieldTitle}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{copy.fieldText}</p>
              <ul className="space-y-3 text-sm sm:text-base text-[#1E293B]">
                {copy.fieldBullets.map((bullet, idx) => {
                  const Icon = BULLET_ICONS[idx] ?? MessageSquare;
                  return (
                    <li key={bullet} className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-12 border-t border-slate-200/80 space-y-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#2563EB]">{copy.editorialKicker}</p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B]">
                {copy.editorialTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {copy.editorialCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-2"
                >
                  <h3 className="text-base font-bold text-[#1E293B]">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] border-t border-slate-200/80 py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <p className="text-sm font-semibold text-[#2563EB]">{faqHeading.kicker}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
              {faqHeading.title}
            </h2>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
            {faqItems.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`sms-faq-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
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
                      id={`sms-faq-${item.id}`}
                      className="px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </FeaturePageTemplate>
  );
}
