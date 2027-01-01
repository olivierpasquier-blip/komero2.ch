import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { localizeHref } from '../../lib/seo';
import { Link, useRouter } from '../Router';
import { BeforeAfter, TradeTabs, type BeforeAfterCopy, type TradesCopy } from './HomeExamples';
import { TryDemo } from './TryDemo';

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

interface TitledText {
  title: string;
  text: string;
}

interface DayMoment extends TitledText {
  link: { label: string; href: string };
}

export interface HomeCopy {
  h1Start: string;
  h1End: string;
  tryCta: string;
  introNote: string;
  reassurance: string;
  pricesLink: string;
  beforeAfter: BeforeAfterCopy;
  trades: TradesCopy;
  tryTitle: string;
  tryText: string;
  intro: string;
  primaryCta: string;
  benefits: readonly string[];
  origin: string;
  /** Le SMS d’appel manqué n’est pas dans la formule la moins chère : on le dit dès le premier écran. */
  premiumLine: string;
  reportTitle: string;
  reportText: string;
  stepsTitle: string;
  steps: readonly TitledText[];
  dayTitle: string;
  dayText: string;
  dayImageAlt: string;
  review: DayMoment & { reply: string; approve: string; approved: string };
  post: DayMoment & { account: string; imageAlt: string; caption: string; hashtags: string };
  call: DayMoment & { premium: string; sms: string };
  closing: TitledText;
  listingTitle: string;
  listingLead: string;
  listingText: string;
  listingStrong: string;
  listingEnd: string;
  listingLink: { label: string; href: string };
  hours: {
    label: string;
    title: string;
    rows: readonly { day: string; value: string }[];
    confirm: string;
    confirmed: string;
  };
  teamTitle: string;
  teamIntro: string;
  team: readonly (TitledText & { strong: string; end: string })[];
  questionText: string;
  phoneDisplay: string;
  phoneE164: string;
  /** Lien WhatsApp de l’équipe : bouton affiché seulement s’il est fourni. */
  whatsappUrl?: string;
  whatsappLabel?: string;
  aboutLink: string;
  proofTitle: string;
  proofText: string;
  proofs: readonly TitledText[];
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
  onDemoTry?: () => void;
  onTrialClick?: (location: string) => void;
}

const H2 =
  'font-extrabold tracking-[-0.02em] leading-[1.14] text-[clamp(1.75rem,3.4vw,2.6rem)] text-balance';
const H3 = 'text-xl sm:text-[21px] font-bold leading-[1.3] text-[#11223E]';
const WRAP = 'max-w-[1200px] mx-auto px-5 sm:px-6';
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8]';
const BLUE_BUTTON = `self-start min-h-[46px] px-5 rounded-[10px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-base font-bold cursor-pointer ${FOCUS}`;
const DONE = 'min-h-[46px] flex items-center font-bold text-[#047857]';
const TEXT_LINK =
  'self-start inline-flex items-center min-h-[32px] text-base font-semibold text-[#1D4ED8] underline underline-offset-4 decoration-blue-200 hover:decoration-current';

function TextLink({ link }: { link: { label: string; href: string } }) {
  return (
    <Link to={link.href} className={TEXT_LINK}>
      {link.label}
    </Link>
  );
}

/** Bouton d’exemple : un geste, puis la confirmation. */
function OneTap({ label, done }: { label: string; done: string }) {
  const [tapped, setTapped] = useState(false);
  return tapped ? (
    <p role="status" className={DONE}>
      {done}
    </p>
  ) : (
    <button type="button" onClick={() => setTapped(true)} className={BLUE_BUTTON}>
      {label}
    </button>
  );
}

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
  onDemoTry,
  onTrialClick,
}: HomeViewProps) {
  const { language } = useRouter();
  const goToReport = (location: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    onReportClick?.(location);
    const target = document.getElementById(reportId);
    if (!target) return;
    event.preventDefault();
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => {
      document.getElementById('radar-commerce')?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="bg-white text-[#1E293B] text-base sm:text-[17px] leading-[1.55]">
      {/* 1. Promesse et bilan gratuit */}
      <section data-home-section="hero" className="bg-[#11223E] text-white">
        <div
          className={`${WRAP} py-9 sm:py-14 lg:py-[72px] grid grid-cols-1 lg:grid-cols-[11fr_10fr] gap-10 lg:gap-16 items-center`}
        >
          <div className="space-y-5 min-w-0">
            <h1 className="font-extrabold tracking-[-0.025em] leading-[1.07] text-[clamp(2.1rem,4.4vw,3.5rem)]">
              {copy.h1Start} <span className="block text-emerald-300">{copy.h1End}</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#DCE5F2] max-w-[32em]">{copy.intro}</p>
            <p className="text-base text-[#B8C6DA] max-w-[34em]">{copy.introNote}</p>
            <a
              href={localizeHref(`/#${reportId}`, language)}
              onClick={goToReport('hero')}
              className="lg:hidden w-full inline-flex items-center justify-center text-center min-h-[58px] px-5 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#06281D] text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11223E] focus-visible:ring-white"
            >
              {copy.primaryCta}
            </a>
            <p className="text-base text-[#DCE5F2] max-lg:text-center">{copy.reassurance}</p>
            <p className="flex flex-wrap gap-x-6 max-lg:justify-center">
              <Link
                to="/tarifs"
                className="inline-flex items-center min-h-[44px] font-semibold text-white underline underline-offset-4"
              >
                {copy.pricesLink}
              </Link>
              <a
                href="#essayer"
                className="inline-flex items-center min-h-[44px] font-semibold text-white underline underline-offset-4"
              >
                {copy.tryCta}
              </a>
            </p>
            <ul className="space-y-2.5 text-[17px] sm:text-lg font-semibold">
              {copy.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 22 22"
                    className="w-[22px] h-[22px] shrink-0 mt-[3px] text-emerald-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 11.5l4.6 4.6L18 6.5" />
                  </svg>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-1.5 max-w-[34em] text-[#B8C6DA]">
              <p className="text-[17px]">{copy.origin}</p>
              <p className="text-base">{copy.premiumLine}</p>
            </div>
          </div>

          <section
            id={reportId}
            aria-labelledby="home-report-title"
            className="scroll-mt-24 min-w-0 rounded-[20px] bg-white text-[#1E293B] p-5 sm:p-8 space-y-4"
          >
            <h2
              id="home-report-title"
              className="text-2xl sm:text-[26px] font-extrabold leading-[1.2] text-[#11223E] text-balance"
            >
              {copy.reportTitle}
            </h2>
            <p className="text-[#475569]">{copy.reportText}</p>
            {form}
          </section>
        </div>
      </section>

      <BeforeAfter copy={copy.beforeAfter} />

      {/* Démonstration à essayer */}
      <section id="essayer" data-home-section="try" className="scroll-mt-20 bg-[#F6F8FB]">
        <div className={`${WRAP} py-12 lg:py-20 space-y-7`}>
          <div className="space-y-3 max-w-[44em]">
            <h2 className={`${H2} text-[#11223E]`}>{copy.tryTitle}</h2>
            <p className="text-lg sm:text-[19px] text-[#475569]">{copy.tryText}</p>
          </div>
          <TryDemo onTry={onDemoTry} />
        </div>
      </section>

      <TradeTabs copy={copy.trades} />

      {/* 2. Ce qui se passe après la demande */}
      <section data-home-section="steps" className="bg-[#EEF4FF]">
        <div className={`${WRAP} py-11 lg:py-16 space-y-7`}>
          <h2 className={`${H2} text-[#11223E]`}>{copy.stepsTitle}</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-12">
            {copy.steps.map((step) => (
              <li key={step.title}>
                <h3 className="text-xl font-bold text-[#11223E]">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Une journée avec Komero */}
      <section id="fonctionnalites" data-home-section="day" className="scroll-mt-20">
        <div
          className={`${WRAP} py-14 lg:py-[88px] grid grid-cols-1 lg:grid-cols-[9fr_11fr] gap-11 lg:gap-[72px] items-start`}
        >
          <div className="min-w-0 space-y-5 lg:sticky lg:top-28">
            <h2 className={`${H2} text-[#11223E]`}>{copy.dayTitle}</h2>
            <p className="text-lg sm:text-[19px] text-[#475569]">{copy.dayText}</p>
            <img
              src="/assets/komero-commercant-boutique-reseaux.webp"
              alt={copy.dayImageAlt}
              width={1200}
              height={896}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/3] lg:aspect-[4/5] lg:max-h-[calc(100vh-22rem)] object-cover rounded-2xl bg-slate-100"
            />
          </div>

          <ol data-testid="home-demo" className="min-w-0 divide-y divide-[#D5DEEA]">
            <li className="pb-7 flex flex-col gap-2.5">
              <h3 className={H3}>{copy.review.title}</h3>
              <p>{copy.review.text}</p>
              <p className="rounded-xl bg-[#EEF4FF] px-4 py-3">{copy.review.reply}</p>
              <OneTap label={copy.review.approve} done={copy.review.approved} />
              <TextLink link={copy.review.link} />
            </li>

            <li className="py-7 flex flex-col gap-2.5">
              <h3 className={H3}>{copy.post.title}</h3>
              <p>{copy.post.text}</p>
              <figure className="m-0 w-full max-w-[340px] rounded-2xl border border-[#CBD5E1] bg-white overflow-hidden">
                <div className="flex items-center gap-2.5 px-3.5 py-3">
                  <span
                    aria-hidden="true"
                    className="w-[34px] h-[34px] rounded-full bg-[#11223E] text-white text-base font-bold flex items-center justify-center"
                  >
                    C
                  </span>
                  <strong className="text-[15px] text-[#11223E]">{copy.post.account}</strong>
                </div>
                <img
                  src="/assets/komero-exemple-tasses-gres.webp"
                  alt={copy.post.imageAlt}
                  width={864}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/5] object-cover bg-slate-100"
                />
                <figcaption className="p-3.5 space-y-2 text-base leading-normal">
                  <p>
                    <strong>{copy.post.account}</strong> {copy.post.caption}
                  </p>
                  <p className="text-[#1D4ED8] [overflow-wrap:anywhere]">{copy.post.hashtags}</p>
                </figcaption>
              </figure>
              <TextLink link={copy.post.link} />
            </li>

            <li className="py-7 flex flex-col gap-2.5">
              <h3 className={H3}>{copy.call.title}</h3>
              <p>
                {copy.call.text} <strong className="text-[#047857]">{copy.call.premium}</strong>
              </p>
              <p className="rounded-xl bg-[#E7F8F1] px-4 py-3">{copy.call.sms}</p>
              <TextLink link={copy.call.link} />
            </li>

            <li className="pt-7 flex flex-col gap-2.5">
              <h3 className={H3}>{copy.closing.title}</h3>
              <p>{copy.closing.text}</p>
            </li>
          </ol>
        </div>
      </section>

      {/* 4. Fiche Google */}
      <section data-home-section="listing" className="bg-[#EEF4FF]">
        <div
          className={`${WRAP} py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-[11fr_9fr] gap-10 lg:gap-[72px] items-center`}
        >
          <div className="min-w-0 space-y-4">
            <h2 className={`${H2} text-[#11223E]`}>{copy.listingTitle}</h2>
            <p className="text-lg sm:text-[19px] text-[#3B4A5E]">{copy.listingLead}</p>
            <p>{copy.listingText}</p>
            <p>
              <strong className="text-[#11223E]">{copy.listingStrong}</strong> {copy.listingEnd}
            </p>
            <TextLink link={copy.listingLink} />
          </div>
          <div className="min-w-0 rounded-[20px] bg-white p-5 sm:p-8 flex flex-col gap-3.5">
            <p className="text-[15px] text-[#526074]">{copy.hours.label}</p>
            <h3 className={H3}>{copy.hours.title}</h3>
            <dl>
              {copy.hours.rows.map((row) => (
                <div
                  key={row.day}
                  className="flex justify-between gap-4 py-3 border-t border-[#D5DEEA]"
                >
                  <dt>{row.day}</dt>
                  <dd className="font-bold whitespace-nowrap">{row.value}</dd>
                </div>
              ))}
            </dl>
            <OneTap label={copy.hours.confirm} done={copy.hours.confirmed} />
          </div>
        </div>
      </section>

      {/* 5. Deux métiers réunis */}
      <section
        data-home-section="team"
        data-testid="home-team-block"
        className="bg-[#11223E] text-white"
      >
        <div className={`${WRAP} py-12 lg:py-20 space-y-10`}>
          <div className="max-w-[44em] space-y-4">
            <h2 className={H2}>{copy.teamTitle}</h2>
            <p className="text-lg sm:text-xl text-[#DCE5F2]">{copy.teamIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-9 lg:gap-[72px]">
            {copy.team.map((job, index) => (
              <div
                key={job.title}
                className={`border-t-[3px] pt-5 space-y-3 text-[17px] sm:text-lg ${index === 0 ? 'border-[#10B981]' : 'border-[#60A5FA]'}`}
              >
                <h3 className="text-2xl lg:text-[26px] font-extrabold leading-[1.2]">{job.title}</h3>
                <p className="text-[#DCE5F2]">{job.text}</p>
                <p>
                  <strong>{job.strong}</strong>
                  {job.end}
                </p>
              </div>
            ))}
          </div>
          <p className="text-lg sm:text-[19px]">
            {copy.questionText}{' '}
            <a
              href={`tel:${copy.phoneE164}`}
              className="font-bold text-emerald-300 underline whitespace-nowrap"
            >
              {copy.phoneDisplay}
            </a>
            {'. '}
            <Link to="/qui-sommes-nous" className="font-semibold text-white underline">
              {copy.aboutLink}
            </Link>
          </p>
          {copy.whatsappUrl && (
            <a
              href={copy.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="home-whatsapp"
              className="inline-flex items-center gap-2.5 min-h-[54px] rounded-xl bg-[#10B981] px-5 text-base font-bold text-[#06281D] hover:bg-[#34D399] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11223E] focus-visible:ring-white"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              {copy.whatsappLabel}
            </a>
          )}
        </div>
      </section>

      {/* 6. Engagements */}
      <section data-home-section="proof">
        <div
          className={`${WRAP} py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8 lg:gap-[72px]`}
        >
          <div className="space-y-4">
            <h2 className={`${H2} text-[#11223E]`}>{copy.proofTitle}</h2>
            <p className="text-lg sm:text-[19px] text-[#475569]">{copy.proofText}</p>
          </div>
          <ul className="divide-y divide-[#D5DEEA]">
            {copy.proofs.map((item) => (
              <li key={item.title} className="py-[18px] first:pt-0 last:pb-0">
                <h3 className="text-[19px] font-bold text-[#11223E]">{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Tarifs */}
      <section id="tarifs" data-home-section="pricing" className="scroll-mt-20 bg-[#F6F8FB]">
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
                    className={`min-h-[54px] inline-flex items-center justify-center text-center px-5 rounded-xl border-2 font-bold transition-colors ${FOCUS} ${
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

      {/* 8. Questions */}
      <section id="faq" data-home-section="faq" className="scroll-mt-20">
        <div
          className={`${WRAP} py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-[4fr_8fr] gap-7 lg:gap-16`}
        >
          <h2 className={`${H2} text-[#11223E]`}>{copy.faqTitle}</h2>
          <div className="divide-y divide-[#D5DEEA]">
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
                  {item.question.replace(/ ([?!»])/g, '\u00a0$1').replace('« ', '«\u00a0')}
                </summary>
                <p className="pb-3">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Guides */}
      <section data-home-section="blog" className="border-t border-[#E2E8F0]">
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

      {/* 10. Dernier appel */}
      <section data-home-section="final" className="bg-[#047857] text-white">
        <div
          className={`${WRAP} py-11 lg:py-16 flex flex-wrap items-center justify-between gap-x-12 gap-y-7`}
        >
          <h2 className={`${H2} max-w-[16em]`}>{copy.finalTitle}</h2>
          <a
            href={localizeHref(`/#${reportId}`, language)}
            onClick={goToReport('home_final')}
            className="w-full sm:w-auto inline-flex items-center justify-center text-center min-h-[58px] px-6 rounded-xl bg-white hover:bg-emerald-50 text-[#11223E] text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#047857] focus-visible:ring-white"
          >
            {copy.primaryCta}
          </a>
        </div>
      </section>
    </div>
  );
}
