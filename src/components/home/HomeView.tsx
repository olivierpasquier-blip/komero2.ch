import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Link } from '../Router';

/**
 * Page d’accueil : présentation seule. Les textes, prix et formulaires viennent de HomePage,
 * pour que komero.fr et komero.ch gardent la même mise en page.
 */

export interface HomePlanView {
  id: 'essentiel' | 'premium';
  name: string;
  tagline: string;
  amountText: string;
  unitText: string;
  note: string;
  features: readonly string[];
  cta: string;
}

export interface HomeFaqView {
  id: string;
  question: string;
  answer: string;
}

export interface HomeGuideView {
  href: string;
  title: string;
}

interface OfferItem {
  label: string;
  text: string;
  href: string;
  /** Fonction réservée à Premium. */
  premium?: boolean;
}

export interface HomeOfferView {
  id: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  items: readonly OfferItem[];
}

interface TitledText {
  title: string;
  text: string;
}

export interface HomeCopy {
  h1: string;
  intro: string;
  primaryCta: string;
  trialCta: string;
  /** Le SMS d’appel manqué n’est pas dans la formule la moins chère : on le dit dès le premier écran. */
  premiumLine: string;
  proof: string;
  demo: {
    label: string;
    dailyLabel: string;
    rankingLabel: string;
    reviewTitle: string;
    reviewTime: string;
    starsLabel: string;
    review: string;
    reply: string;
    approve: string;
    approved: string;
    postTitle: string;
    postTime: string;
    postAlt: string;
    post: string;
    callTitle: string;
    callTime: string;
    sms: string;
  };
  premiumTag: string;
  offerTitle: string;
  offerIntro: string;
  offers: readonly HomeOfferView[];
  controlTitle: string;
  controlText: string;
  steps: readonly TitledText[];
  reportTitle: string;
  reportText: string;
  reportExampleLabel: string;
  reportRows: readonly { name: string; reviews: number; rating: string; isYou?: boolean }[];
  reviewsWord: string;
  formTitle: string;
  teamTitle: string;
  teamIntro: string;
  forYou: string;
  team: readonly { title: string; text: string; benefit: string }[];
  questionLabel: string;
  questionText: string;
  phoneDisplay: string;
  phoneE164: string;
  /** Lien WhatsApp de l’équipe : bouton affiché seulement s’il est fourni. */
  whatsappUrl?: string;
  whatsappLabel?: string;
  aboutLink: string;
  pricingTitle: string;
  pricingIntro: string;
  pricingLink: string;
  faqTitle: string;
  guidesTitle: string;
  guidesAll: string;
  finalTitle: string;
}

interface HomeViewProps {
  copy: HomeCopy;
  /** Ancre du bloc bilan, visée par les liens des autres pages. */
  reportId: string;
  form: React.ReactNode;
  plans: readonly HomePlanView[];
  billingToggle?: React.ReactNode;
  billingNote?: string;
  faq: readonly HomeFaqView[];
  guides: readonly HomeGuideView[];
  onReportClick?: (location: string) => void;
  onTrialClick?: (location: string) => void;
}

const H2 =
  'font-extrabold tracking-[-0.02em] leading-[1.14] text-[clamp(1.75rem,3.4vw,2.6rem)] text-balance';
const WRAP = 'max-w-[1200px] mx-auto px-5 sm:px-6';
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8]';

export function HomeView({
  copy,
  reportId,
  form,
  plans,
  billingToggle,
  billingNote,
  faq,
  guides,
  onReportClick,
  onTrialClick,
}: HomeViewProps) {
  const [approved, setApproved] = useState(false);
  const maxReviews = Math.max(...copy.reportRows.map((row) => row.reviews));

  const goToReport = (location: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    onReportClick?.(location);
    const target = document.getElementById(reportId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      document.getElementById('radar-commerce')?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="bg-white text-[#1E293B] text-base sm:text-[17px] leading-[1.55]">
      {/* 1. Promesse et exemple des trois services */}
      <section data-home-section="hero" className="bg-[#11223E] text-white">
        <div
          className={`${WRAP} py-7 sm:py-14 lg:py-[72px] grid grid-cols-1 lg:grid-cols-[11fr_10fr] gap-12 items-center`}
        >
          <div className="space-y-4 sm:space-y-5 min-w-0">
            <h1 className="font-extrabold tracking-[-0.025em] leading-[1.08] text-[clamp(1.9rem,3.7vw,2.95rem)] text-balance">
              {copy.h1.replace(/ :/g, '\u00a0:')}
            </h1>
            <p className="text-[17px] sm:text-[19px] text-[#DCE5F2] max-w-[34em]">{copy.intro}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <a
                href={`/#${reportId}`}
                onClick={goToReport('hero')}
                className="w-full sm:w-auto inline-flex items-center justify-center text-center min-h-[56px] px-5 sm:px-6 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#06281D] text-[17px] sm:text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11223E] focus-visible:ring-white"
              >
                {copy.primaryCta}
              </a>
              <Link
                to="/lancement"
                onClick={() => onTrialClick?.('hero')}
                className="inline-flex items-center min-h-[44px] font-semibold text-white underline underline-offset-[5px] hover:text-emerald-200"
              >
                {copy.trialCta}
              </Link>
            </div>
            <p className="text-[17px] sm:text-lg font-semibold text-white">{copy.proof}</p>
            <p className="text-base text-[#B8C6DA]">{copy.premiumLine}</p>
          </div>

          <div
            data-testid="home-demo"
            role="group"
            aria-label={copy.demo.label}
            className="min-w-0 space-y-3.5 text-[#1E293B]"
          >
            <p className="text-base text-[#B8C6DA]">{copy.demo.label}</p>
            <p className="text-lg font-bold text-emerald-300">{copy.demo.dailyLabel}</p>
            <div className="rounded-2xl bg-white px-5 py-4 flex items-center gap-4">
              <img
                src="/assets/komero-salon-coiffure-repondeur-sms.webp"
                alt={copy.demo.postAlt}
                width={92}
                height={92}
                decoding="async"
                className="w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] rounded-[10px] object-cover shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <p className="flex justify-between gap-3 text-[15px]">
                  <strong>{copy.demo.postTitle}</strong>
                  <span className="text-[#526074] whitespace-nowrap">{copy.demo.postTime}</span>
                </p>
                <p className="text-base">{copy.demo.post}</p>
              </div>
            </div>
            <div className="rounded-2xl bg-white px-5 py-4 space-y-2.5">
              <p className="flex justify-between gap-3 text-[15px]">
                <strong>{copy.demo.callTitle}</strong>
                <span className="text-[#526074] whitespace-nowrap">{copy.demo.callTime}</span>
              </p>
              <p className="text-base rounded-[10px] bg-[#E7F8F1] px-3.5 py-2.5">
                {copy.demo.sms}
              </p>
            </div>
            <p className="pt-2 text-lg font-bold text-emerald-300">{copy.demo.rankingLabel}</p>
            <div className="rounded-2xl bg-white px-5 py-4 space-y-2.5">
              <p className="flex justify-between gap-3 text-[15px]">
                <strong>{copy.demo.reviewTitle}</strong>
                <span className="text-[#526074] whitespace-nowrap">{copy.demo.reviewTime}</span>
              </p>
              <p className="text-base">
                <span
                  role="img"
                  aria-label={copy.demo.starsLabel}
                  className="text-[#B45309] tracking-[2px]"
                >
                  ★★★★★
                </span>{' '}
                {copy.demo.review}
              </p>
              <p className="text-base rounded-[10px] bg-[#EEF4FF] px-3.5 py-2.5">
                {copy.demo.reply}
              </p>
              {approved ? (
                <p
                  role="status"
                  className="min-h-[44px] flex items-center font-bold text-[#047857]"
                >
                  {copy.demo.approved}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setApproved(true)}
                  className={`min-h-[44px] px-5 rounded-[10px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-base font-bold cursor-pointer ${FOCUS}`}
                >
                  {copy.demo.approve}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Toute l’offre */}
      <section id="fonctionnalites" data-home-section="offer" className="scroll-mt-20">
        <div className={`${WRAP} py-14 lg:py-[88px] space-y-10`}>
          <div className="max-w-[46em] space-y-3.5">
            <h2 className={`${H2} text-[#11223E]`}>{copy.offerTitle}</h2>
            <p className="text-lg sm:text-[19px] text-[#475569]">{copy.offerIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-10 lg:gap-16">
            {copy.offers.map((offer) => (
              <article
                key={offer.id}
                data-testid={`home-offer-${offer.id}`}
                className="min-w-0 space-y-5"
              >
                <img
                  src={offer.image}
                  alt={offer.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover rounded-2xl bg-slate-100"
                />
                <div className="space-y-2">
                  <h3 className="text-2xl lg:text-[28px] font-extrabold tracking-[-0.01em] leading-[1.2] text-[#11223E]">
                    {offer.title}
                  </h3>
                  <p className="text-[#475569]">{offer.text}</p>
                </div>
                <ul className="divide-y divide-[#D5DEEA] border-t border-[#D5DEEA]">
                  {offer.items.map((item) => (
                    <li key={item.label} className="py-3.5">
                      <Link
                        to={item.href}
                        className="font-bold text-[#11223E] underline decoration-slate-300 underline-offset-4 hover:text-[#1D4ED8] hover:decoration-current"
                      >
                        {item.label}
                      </Link>
                      {item.premium && (
                        <span className="ml-2.5 inline-block rounded-md bg-[#E7F8F1] px-2 py-0.5 text-sm font-bold text-[#047857]">
                          {copy.premiumTag}
                        </span>
                      )}
                      <span className="block">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Le commerçant garde la main */}
      <section data-home-section="control" className="bg-[#EEF4FF]">
        <div
          className={`${WRAP} py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-9 lg:gap-16`}
        >
          <div className="space-y-4">
            <h2 className={`${H2} text-[#11223E]`}>{copy.controlTitle}</h2>
            <p className="text-lg sm:text-[19px] text-[#3B4A5E]">{copy.controlText}</p>
          </div>
          <ol className="divide-y divide-[#C3D3EC]">
            {copy.steps.map((step) => (
              <li key={step.title} className="py-5 first:pt-0 last:pb-0">
                <h3 className="text-xl font-bold text-[#11223E]">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Bilan Google gratuit */}
      <section id={reportId} data-home-section="report" className="scroll-mt-16">
        <div
          className={`${WRAP} py-14 lg:py-[88px] grid grid-cols-1 lg:grid-cols-[11fr_9fr] gap-10 lg:gap-16 items-start`}
        >
          <div className="space-y-5 min-w-0">
            <h2 className={`${H2} text-[#11223E]`}>{copy.reportTitle}</h2>
            <p className="text-lg sm:text-[19px] text-[#475569]">{copy.reportText}</p>
            <div className="space-y-3.5 pt-1.5">
              <p className="text-base text-[#526074]">{copy.reportExampleLabel}</p>
              <ul className="space-y-3.5">
                {copy.reportRows.map((row) => (
                  <li
                    key={row.name}
                    className="grid grid-cols-[84px_minmax(0,1fr)_104px] sm:grid-cols-[116px_minmax(0,1fr)_118px] gap-3 items-center"
                  >
                    <span className="font-semibold">{row.name}</span>
                    <span aria-hidden="true" className="block h-[22px] rounded-md bg-[#E8EDF5]">
                      <span
                        className={`block h-full rounded-md ${row.isYou ? 'bg-[#10B981]' : 'bg-[#94A6BF]'}`}
                        style={{ width: `${Math.round((row.reviews / maxReviews) * 100)}%` }}
                      />
                    </span>
                    <span className="text-base tabular-nums whitespace-nowrap">
                      {row.reviews} {copy.reviewsWord}, {row.rating}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="min-w-0 rounded-[20px] bg-[#11223E] text-white p-5 sm:p-8 space-y-5">
            <h3 className="text-2xl sm:text-[26px] font-bold leading-[1.2]">{copy.formTitle}</h3>
            {form}
          </div>
        </div>
      </section>

      {/* 5. Deux métiers réunis */}
      <section data-home-section="team" data-testid="home-team-block" className="bg-[#F6F8FB]">
        <div className={`${WRAP} py-12 lg:py-20 space-y-10`}>
          <div className="max-w-[46em] space-y-3.5">
            <h2 className={`${H2} text-[#11223E]`}>{copy.teamTitle}</h2>
            <p className="text-lg sm:text-[19px] text-[#3B4A5E]">{copy.teamIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-9 lg:gap-16">
            {copy.team.map((job, index) => (
              <div
                key={job.title}
                className={`border-t-[3px] pt-5 space-y-3.5 ${index === 0 ? 'border-[#10B981]' : 'border-[#1D4ED8]'}`}
              >
                <h3 className="text-[22px] lg:text-2xl font-bold leading-[1.2] text-[#11223E]">
                  {job.title}
                </h3>
                <p>{job.text}</p>
                <p>
                  <strong>{copy.forYou}</strong> {job.benefit}
                </p>
              </div>
            ))}
          </div>
          <p className="text-lg sm:text-[19px]">
            <strong>{copy.questionLabel}</strong> {copy.questionText}{' '}
            <a
              href={`tel:${copy.phoneE164}`}
              className="font-bold text-[#1D4ED8] underline whitespace-nowrap"
            >
              {copy.phoneDisplay}
            </a>
            .{' '}
            <Link to="/qui-sommes-nous" className="font-semibold text-[#1D4ED8] underline">
              {copy.aboutLink}
            </Link>
          </p>
          {copy.whatsappUrl && (
            <a
              href={copy.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="home-whatsapp"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#047857] px-5 py-3.5 text-base font-bold text-white hover:bg-[#065F46] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8]"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              {copy.whatsappLabel}
            </a>
          )}
        </div>
      </section>

      {/* 6. Tarifs */}
      <section id="tarifs" data-home-section="pricing" className="scroll-mt-20">
        <div className={`${WRAP} py-14 lg:py-[88px] space-y-8`}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div className="space-y-3.5 max-w-[42em]">
              <h2 className={`${H2} text-[#11223E]`}>{copy.pricingTitle}</h2>
              <p className="text-lg sm:text-[19px] text-[#475569]">{copy.pricingIntro}</p>
            </div>
            {billingToggle}
          </div>
          <div id="starter-pack" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((plan) => {
              const isPremium = plan.id === 'premium';
              return (
                <article
                  key={plan.id}
                  data-testid={`landing-plan-${plan.id}`}
                  className={`rounded-[20px] border-2 p-6 sm:p-9 flex flex-col gap-[18px] ${
                    isPremium
                      ? 'border-[#11223E] bg-[#11223E] text-white'
                      : 'border-[#D5DEEA] bg-white'
                  }`}
                >
                  <h3 className="text-[26px] font-bold leading-[1.2]">{plan.name}</h3>
                  <p className={isPremium ? 'text-[#DCE5F2]' : 'text-[#475569]'}>{plan.tagline}</p>
                  <div>
                    <p>
                      <strong className="font-display text-[42px] sm:text-[46px] leading-none font-extrabold tabular-nums">
                        {plan.amountText}
                      </strong>{' '}
                      {plan.unitText}
                    </p>
                    <p
                      className={`mt-2 text-[15px] tabular-nums ${isPremium ? 'text-[#B8C6DA]' : 'text-[#526074]'}`}
                    >
                      {plan.note}
                    </p>
                  </div>
                  <ul className="list-disc pl-5 space-y-2 flex-1">
                    {plan.features.map((feature, index) => (
                      <li key={feature} className={isPremium && index === 0 ? 'font-bold' : ''}>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/lancement"
                    onClick={() => onTrialClick?.(`home_pricing_${plan.id}`)}
                    data-testid={`landing-launch-cta-${plan.id}`}
                    className={`min-h-[52px] inline-flex items-center justify-center text-center px-5 rounded-xl border-2 font-bold transition-colors ${FOCUS} ${
                      isPremium
                        ? 'border-transparent bg-[#10B981] hover:bg-[#34D399] text-[#06281D]'
                        : 'border-[#11223E] text-[#11223E] hover:bg-[#11223E] hover:text-white'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="text-base text-[#526074]">
            {billingNote}{' '}
            <Link to="/tarifs" className="font-semibold text-[#1D4ED8] underline">
              {copy.pricingLink}
            </Link>
          </p>
        </div>
      </section>

      {/* 7. Questions */}
      <section id="faq" data-home-section="faq" className="scroll-mt-20 bg-[#EEF4FF]">
        <div
          className={`${WRAP} py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-[4fr_8fr] gap-7 lg:gap-16`}
        >
          <h2 className={`${H2} text-[#11223E]`}>{copy.faqTitle}</h2>
          <div className="divide-y divide-[#C3D3EC]">
            {faq.map((item, index) => (
              <details
                key={item.id}
                open={index === 0}
                data-testid={`home-faq-item-${item.id}`}
                className="py-2 first:pt-0"
              >
                <summary
                  className={`cursor-pointer py-2.5 text-lg font-bold text-[#11223E] rounded-sm ${FOCUS}`}
                >
                  {item.question.replace(/ ([?!»])/g, '\u00a0$1')}
                </summary>
                <p className="pb-3">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Guides */}
      <section data-home-section="blog">
        <div
          className={`${WRAP} py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-[4fr_8fr] gap-5 lg:gap-16`}
        >
          <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-[#11223E]">
            {copy.guidesTitle}
          </h2>
          <ul>
            {guides.map((guide) => (
              <li key={guide.href}>
                <a
                  href={guide.href}
                  className="block py-2 font-semibold text-[#1D4ED8] underline underline-offset-4 decoration-blue-200 hover:decoration-current"
                >
                  {guide.title}
                </a>
              </li>
            ))}
            <li>
              <a href="/blog" className="block py-2 text-[#475569] underline underline-offset-4">
                {copy.guidesAll}
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* 9. Dernier appel */}
      <section data-home-section="final" className="bg-[#047857] text-white">
        <div
          className={`${WRAP} py-11 lg:py-16 flex flex-wrap items-center justify-between gap-x-12 gap-y-7`}
        >
          <h2 className={`${H2} max-w-[16em]`}>{copy.finalTitle}</h2>
          <a
            href={`/#${reportId}`}
            onClick={goToReport('home_final')}
            className="w-full sm:w-auto inline-flex items-center justify-center text-center min-h-[56px] px-5 sm:px-6 rounded-xl bg-white hover:bg-emerald-50 text-[#11223E] text-[17px] sm:text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#047857] focus-visible:ring-white"
          >
            {copy.primaryCta}
          </a>
        </div>
      </section>
    </div>
  );
}
