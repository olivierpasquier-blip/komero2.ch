import { MapPin, QrCode, ShieldCheck, Star } from 'lucide-react';
import { ASSETS } from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { ResilientImage } from '../components/DeviceFrames';
import { FeaturePageTemplate } from '../components/FeaturePageTemplate';
import { GoogleReviewsHeroVisual } from '../components/mockups/FeatureHeroMockups';
import { GoogleReviewsMockup } from '../components/mockups/GoogleReviewsMockup';
import { ReviewGuides } from '../components/ReviewGuides';
import { TryDemo } from '../components/home/TryDemo';
import { trackDemo } from '../lib/analytics';

const DEMO_INTRO = {
  fr: ['Un avis arrive. Et après\u00a0?', 'Choisissez un avis et répondez. S’il a 5 étoiles, faites-en un post Instagram et Facebook.'],
  de: ['Eine Bewertung kommt. Und dann?', 'Wählen Sie eine Bewertung und antworten Sie. Hat sie 5 Sterne, machen Sie daraus einen Beitrag für Instagram und Facebook.'],
  en: ['A review comes in. Then what?', 'Pick a review and reply. If it has 5 stars, turn it into an Instagram and Facebook post.'],
} as const;

const BULLET_ICONS = [MapPin, QrCode, Star, ShieldCheck] as const;

export function GoogleReviewsPage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language].featurePages['/avis-google-ia'];

  return (
    <FeaturePageTemplate
      currentPath="/avis-google-ia"
      moduleNumber={copy.moduleNumber}
      tierLabel={copy.tierLabel}
      tierNote={copy.tierNote}
      headline={copy.headline}
      subtitle={copy.subtitle}
      problemTitle={copy.problemTitle}
      problemPoints={copy.problemPoints}
      solutionTitle={copy.solutionTitle}
      solutionPoints={copy.solutionPoints}
      heroVisual={<GoogleReviewsHeroVisual />}
      mockup={<GoogleReviewsMockup />}
      beforeHero={
        <section id="avis-en-post" className="scroll-mt-20 border-y border-slate-200/80 bg-[#F6F8FB] py-12 lg:py-16">
          <div className="mx-auto max-w-[1100px] space-y-7 px-5">
            <div className="max-w-[44em] space-y-3">
              <h2 className="text-3xl font-extrabold leading-[1.14] tracking-tight text-[#11223E] sm:text-4xl">{DEMO_INTRO[language][0]}</h2>
              <p className="text-lg text-[#475569]">{DEMO_INTRO[language][1]}</p>
            </div>
            <TryDemo key={language} reviewsOnly onTry={() => trackDemo()} />
          </div>
        </section>
      }
    >
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <ResilientImage
                  src={ASSETS.bakeryCounter}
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
              <ul className="space-y-2.5 text-sm sm:text-base text-[#1E293B]">
                {copy.fieldBullets.map((bullet, idx) => {
                  const Icon = BULLET_ICONS[idx] ?? ShieldCheck;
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
      <ReviewGuides />
    </FeaturePageTemplate>
  );
}
