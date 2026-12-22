import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG, type Language } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { trackLaunchLeadSubmit } from '../lib/analytics';
import {
  EMPTY_LAUNCH_FORM,
  submitLaunchReservation,
  validateLaunchForm,
  type LaunchFormInput,
  type LaunchSubmissionResult,
  type LaunchValidationErrors,
} from '../lib/prospect';
import { Link } from '../components/Router';

interface LaunchCopy {
  kicker: string;
  h1: string;
  subtitle: string;
  howItWorksTitle: string;
  howItWorksSteps: [string, string, string, string];
  keepNumberNote: string;
  bullets: [string, string, string];
  spotsText: (remaining: number, total: number) => string;
  trustLine: string;
  trustLinkLabel: string;
  formTitle: string;
  formSubtitle: string;
  labels: {
    commerce: string;
    commercePlaceholder: string;
    commune: string;
    communePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    tel: string;
    telOptional: string;
    telPlaceholder: string;
  };
  consentPrefix: string;
  consentLink: string;
  consentSuffix: string;
  submitIdle: string;
  submitLoading: string;
  reassurance: string;
  successTitle: string;
  successBody: string;
  fallbackTitle: string;
  fallbackBody: string;
  fallbackEmailBtn: string;
  fallbackCallBtn: string;
  backPricingLink: string;
  pricingReminder: string;
}

const LAUNCH_COPY: Record<Language, LaunchCopy> = {
  fr: {
    kicker: 'Offre de lancement en Suisse romande',
    h1: '30 jours offerts aux 5 premiers commerces suisses',
    subtitle:
      "Vos réponses aux avis Google et vos posts préparés pour vous (vous validez chaque publication), et un SMS automatique sur vos appels manqués avec votre texte.",
    howItWorksTitle: 'Vos 30 jours gratuits, comment ça se passe ?',
    howItWorksSteps: [
      'Vous laissez vos coordonnées.',
      'Olivier vous contacte et branche tout avec vous, en 10 minutes environ.',
      'Vous profitez de toutes les fonctions Premium pendant 30 jours.',
      "Tout s'arrête automatiquement. Vous continuez seulement si vous le décidez.",
    ],
    keepNumberNote: 'Vous gardez votre numéro de téléphone actuel.',
    bullets: [
      'sans carte bancaire',
      'arrêt automatique à la fin des 30 jours',
      'mise en route accompagnée',
    ],
    spotsText: (remaining, total) =>
      `Il reste ${remaining} ${remaining > 1 ? 'places' : 'place'} sur ${total}`,
    trustLine: 'Pensé pour le comptoir, pas pour le bureau. Vous validez entre deux clients.',
    trustLinkLabel: 'Découvrir qui sommes-nous',
    formTitle: 'Réservez votre place pour les 30 jours offerts',
    formSubtitle:
      'Remplissez ces quelques champs en 30 secondes : Olivier vous recontacte personnellement pour lancer votre espace en 10 minutes.',
    labels: {
      commerce: 'Nom du commerce',
      commercePlaceholder: 'Ex. Boulangerie du Lac',
      commune: 'Commune',
      communePlaceholder: 'Ex. Carouge, Nyon, Lausanne…',
      email: 'E-mail',
      emailPlaceholder: 'Ex. contact@moncommerce.ch',
      tel: 'Téléphone',
      telOptional: '(facultatif)',
      telPlaceholder: 'Ex. +41 79 123 45 67',
    },
    consentPrefix:
      'J’accepte que Komero utilise ces informations pour me recontacter au sujet de mon offre de lancement, conformément à la nLPD (Suisse), au RGPD et à la ',
    consentLink: 'Politique de confidentialité',
    consentSuffix: '.',
    submitIdle: 'Essayer 30 jours gratuitement',
    submitLoading: 'Envoi de votre réservation...',
    reassurance: 'Sans carte bancaire · Arrêt automatique au bout de 30 jours · Mise en route en 10 minutes',
    successTitle: 'Votre place est réservée !',
    successBody:
      'Merci beaucoup ! Nous avons bien reçu votre demande. Olivier vous écrit ou vous appelle sous 24h pour mettre en route votre espace en 10 minutes, sans carte bancaire et sans engagement.',
    fallbackTitle:
      'Connexion temporairement interrompue — votre réservation a été sauvegardée localement.',
    fallbackBody:
      'Transmettez-la directement par e-mail pré-rempli ou appelez-nous immédiatement :',
    fallbackEmailBtn: 'Envoyer par e-mail',
    fallbackCallBtn: 'Appeler le',
    backPricingLink: 'Voir le détail des formules en CHF',
    pricingReminder:
      'Ensuite, si vous choisissez librement de continuer : Essentiel 24 CHF/mois ou Premium 59 CHF/mois, sans engagement.',
  },
  de: {
    kicker: 'Startangebot in der Schweiz',
    h1: '30 Tage gratis für die ersten 5 Schweizer Geschäfte',
    subtitle:
      'Ihre Antworten auf Google-Bewertungen und Ihre Beiträge für Sie vorbereitet (Sie geben jeden Inhalt frei) sowie eine automatische SMS bei verpassten Anrufen mit Ihrem Text.',
    howItWorksTitle: 'Ihre 30 kostenlosen Tage – wie läuft das ab?',
    howItWorksSteps: [
      'Sie hinterlassen Ihre Kontaktdaten.',
      'Olivier meldet sich bei Ihnen und richtet alles gemeinsam in etwa 10 Minuten ein.',
      'Sie nutzen 30 Tage lang alle Premium-Funktionen.',
      'Alles stoppt automatisch. Sie machen nur weiter, wenn Sie es möchten.',
    ],
    keepNumberNote: 'Sie behalten Ihre aktuelle Telefonnummer.',
    bullets: [
      'ohne Kreditkarte',
      'automatischer Stopp nach 30 Tagen',
      'persönlich begleitete Einrichtung',
    ],
    spotsText: (remaining, total) =>
      `Noch ${remaining} von ${total} ${remaining > 1 ? 'Plätzen' : 'Platz'} frei`,
    trustLine: 'Für die Ladentheke gemacht, nicht fürs Büro. Sie geben zwischen zwei Kunden frei.',
    trustLinkLabel: 'Mehr über uns erfahren',
    formTitle: 'Reservieren Sie Ihren Platz für 30 Tage gratis',
    formSubtitle:
      'Füllen Sie diese wenigen Felder in 30 Sekunden aus: Olivier meldet sich persönlich bei Ihnen für die Einrichtung in 10 Minuten.',
    labels: {
      commerce: 'Name des Geschäfts',
      commercePlaceholder: 'Z. B. Bäckerei Sonnenschein',
      commune: 'Gemeinde',
      communePlaceholder: 'Z. B. Bern, Lausanne, Genf…',
      email: 'E-Mail',
      emailPlaceholder: 'Z. B. kontakt@meingeschaeft.ch',
      tel: 'Telefon',
      telOptional: '(optional)',
      telPlaceholder: 'Z. B. +41 79 123 45 67',
    },
    consentPrefix:
      'Ich bin einverstanden, dass Komero diese Angaben zur Bearbeitung meiner Reservierung gemäss revDSG (Schweiz), DSGVO und der ',
    consentLink: 'Datenschutzerklärung',
    consentSuffix: ' verwendet.',
    submitIdle: '30 Tage kostenlos testen',
    submitLoading: 'Reservierung wird gesendet...',
    reassurance: 'Ohne Kreditkarte · Automatischer Stopp nach 30 Tagen · Einrichtung in 10 Minuten',
    successTitle: 'Ihr Platz ist reserviert!',
    successBody:
      'Herzlichen Dank! Wir haben Ihre Reservierung erhalten. Olivier meldet sich innert 24 Stunden persönlich bei Ihnen, um Ihren Zugang in 10 Minuten einzurichten.',
    fallbackTitle:
      'Verbindung kurz unterbrochen — Ihre Reservierung wurde lokal zwischengespeichert.',
    fallbackBody:
      'Senden Sie sie direkt per vorausgefüllter E-Mail ab oder rufen Sie uns an:',
    fallbackEmailBtn: 'Per E-Mail senden',
    fallbackCallBtn: 'Anrufen:',
    backPricingLink: 'Pakete in CHF ansehen',
    pricingReminder:
      'Danach nur auf Ihren Wunsch: Basis 24 CHF/Monat oder Premium 59 CHF/Monat, ohne Vertragsbindung.',
  },
  en: {
    kicker: 'Switzerland launch offer',
    h1: '30 days free for the first 5 Swiss shops',
    subtitle:
      'Your Google review replies and social posts drafted for you (you approve every publication), plus an automatic missed-call SMS using the text you choose.',
    howItWorksTitle: 'How do your 30 free days work?',
    howItWorksSteps: [
      'You leave your contact details.',
      'Olivier contacts you and connects everything with you in about 10 minutes.',
      'You enjoy all Premium features for 30 days.',
      'Everything stops automatically. You only continue if you decide to.',
    ],
    keepNumberNote: 'You keep your current phone number.',
    bullets: [
      'no credit card required',
      'automatic stop after 30 days',
      'guided 10-minute onboarding',
    ],
    spotsText: (remaining, total) =>
      `${remaining} ${remaining > 1 ? 'spots' : 'spot'} left out of ${total}`,
    trustLine: 'Built for the shop counter, not the office. You approve between two customers.',
    trustLinkLabel: 'Meet the team',
    formTitle: 'Reserve your 30-day free spot',
    formSubtitle:
      'Fill in these few fields in 30 seconds: Olivier gets back to you personally to set up your workspace in 10 minutes.',
    labels: {
      commerce: 'Shop name',
      commercePlaceholder: 'e.g. Lakeview Bakery',
      commune: 'Municipality',
      communePlaceholder: 'e.g. Carouge, Nyon, Lausanne…',
      email: 'Email',
      emailPlaceholder: 'e.g. hello@myshop.ch',
      tel: 'Phone',
      telOptional: '(optional)',
      telPlaceholder: 'e.g. +41 79 123 45 67',
    },
    consentPrefix:
      'I agree that Komero may use these details to contact me about this launch offer in accordance with the Swiss FADP, GDPR, and our ',
    consentLink: 'Privacy Policy',
    consentSuffix: '.',
    submitIdle: 'Try 30 days free',
    submitLoading: 'Submitting your reservation...',
    reassurance: 'No credit card · Automatic stop after 30 days · Live in 10 minutes',
    successTitle: 'Your spot is reserved!',
    successBody:
      'Thank you! We received your request. Olivier will reach out within 24 hours to set up your workspace in 10 minutes, with no credit card and zero obligation.',
    fallbackTitle:
      'Connection briefly interrupted — your reservation was saved locally.',
    fallbackBody:
      'Send it right away via pre-filled email or give us a quick call:',
    fallbackEmailBtn: 'Send by email',
    fallbackCallBtn: 'Call',
    backPricingLink: 'View CHF plans',
    pricingReminder:
      'Afterwards, only if you choose to continue: Essential 24 CHF/month or Premium 59 CHF/month, no commitment.',
  },
};

export function LaunchPage() {
  const { language } = useLanguage();
  const copy = LAUNCH_COPY[language];
  const remainingSpots = SITE_CONFIG.launchOfferRemainingSpots;
  const totalSpots = SITE_CONFIG.launchOfferTotalSpots;

  const [formState, setFormState] = useState<LaunchFormInput>(EMPTY_LAUNCH_FORM);
  const [errors, setErrors] = useState<LaunchValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fallbackResult, setFallbackResult] = useState<LaunchSubmissionResult | null>(null);

  const handleChange = <K extends keyof LaunchFormInput>(field: K, value: LaunchFormInput[K]) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (field !== 'canton') {
      const errorField = field as keyof LaunchValidationErrors;
      if (errors[errorField]) {
        setErrors((prev) => ({ ...prev, [errorField]: undefined }));
      }
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFallbackResult(null);

    const validation = validateLaunchForm(formState, language);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await submitLaunchReservation(formState, { lang: language });
      trackLaunchLeadSubmit('');
      if (result.status === 'sent') {
        setFallbackResult(null);
      } else {
        setFallbackResult(result);
      }
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-10 sm:py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Colonne gauche : promesse claire + 3 points + places restantes + confiance */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/95 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#047857]">
              <Sparkles className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
              <span>{copy.kicker}</span>
            </div>

            <h1 className="text-[clamp(1.95rem,3.4vw,3.05rem)] font-extrabold tracking-tight text-[#1E293B] leading-[1.09] text-balance">
              {copy.h1}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {copy.subtitle}
            </p>

            {/* Déroulé des 30 jours gratuits avant le formulaire */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-extrabold text-[#1E293B]">
                {copy.howItWorksTitle}
              </h2>
              <ol className="space-y-2.5 text-sm sm:text-base text-slate-700">
                {copy.howItWorksSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#2563EB] text-white text-xs font-bold shrink-0 mt-0.5 tabular-nums">
                      {index + 1}
                    </span>
                    <span className="leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="pt-2 border-t border-slate-200/80 text-sm font-semibold text-[#047857] flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                <span>{copy.keepNumberNote}</span>
              </p>
            </div>

            {/* 3 points essentiels */}
            <ul className="flex flex-wrap items-center gap-2">
              {copy.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#1E293B]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#10B981] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="first-letter:uppercase">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Compteur places restantes (modifiable à un seul endroit dans siteConfig.ts) */}
            <div
              data-testid="launch-remaining-spots"
              className="rounded-xl border border-blue-200 bg-blue-50/75 px-4 py-3.5 flex items-center justify-between gap-3"
            >
              <span className="text-sm sm:text-base font-extrabold text-[#1E293B] tabular-nums">
                {copy.spotsText(remainingSpots, totalSpots)}
              </span>
              <span className="text-xs font-bold text-[#2563EB] bg-white border border-blue-200 rounded-md px-2.5 py-1 whitespace-nowrap">
                {remainingSpots} / {totalSpots}
              </span>
            </div>

            {/* Ligne de confiance + lien /qui-sommes-nous */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-2.5">
              <p className="text-sm sm:text-base font-semibold text-[#1E293B] flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                <span>{copy.trustLine}</span>
              </p>
              <Link
                to="/qui-sommes-nous"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors pl-6"
              >
                <span>{copy.trustLinkLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {copy.pricingReminder}{' '}
              <Link
                to="/tarifs"
                className="font-semibold text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8]"
              >
                {copy.backPricingLink}
              </Link>
              .
            </p>
          </div>

          {/* Colonne droite : formulaire de réservation */}
          <div className="lg:col-span-6">
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                data-testid="launch-reservation-form"
                className="rounded-2xl border-2 border-[#2563EB] bg-[#F8FAFC] p-6 sm:p-8 space-y-5 shadow-[0_24px_54px_-32px_rgba(37,99,235,0.3)]"
              >
                <div className="space-y-1.5 border-b border-slate-200/80 pb-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B]">
                    {copy.formTitle}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{copy.formSubtitle}</p>
                </div>

                {/* Nom du commerce */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="launch-commerce"
                    className="block text-sm font-semibold text-[#1E293B]"
                  >
                    {copy.labels.commerce} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="launch-commerce"
                    name="commerce"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder={copy.labels.commercePlaceholder}
                    value={formState.commerce}
                    onChange={(e) => handleChange('commerce', e.target.value)}
                    aria-invalid={Boolean(errors.commerce)}
                    aria-describedby={errors.commerce ? 'launch-error-commerce' : undefined}
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base sm:text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                      errors.commerce ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.commerce && (
                    <p
                      id="launch-error-commerce"
                      role="alert"
                      className="text-xs font-medium text-red-600"
                    >
                      {errors.commerce}
                    </p>
                  )}
                </div>

                {/* Commune */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="launch-commune"
                    className="block text-sm font-semibold text-[#1E293B]"
                  >
                    {copy.labels.commune} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="launch-commune"
                    name="commune"
                    type="text"
                    required
                    autoComplete="address-level2"
                    placeholder={copy.labels.communePlaceholder}
                    value={formState.commune}
                    onChange={(e) => handleChange('commune', e.target.value)}
                    aria-invalid={Boolean(errors.commune)}
                    aria-describedby={errors.commune ? 'launch-error-commune' : undefined}
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base sm:text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                      errors.commune ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.commune && (
                    <p
                      id="launch-error-commune"
                      role="alert"
                      className="text-xs font-medium text-red-600"
                    >
                      {errors.commune}
                    </p>
                  )}
                </div>

                {/* E-mail */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="launch-email"
                    className="block text-sm font-semibold text-[#1E293B]"
                  >
                    {copy.labels.email} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="launch-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={copy.labels.emailPlaceholder}
                    value={formState.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'launch-error-email' : undefined}
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base sm:text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                      errors.email ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="launch-error-email"
                      role="alert"
                      className="text-xs font-medium text-red-600"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Téléphone (facultatif) */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="launch-tel"
                    className="block text-sm font-semibold text-[#1E293B]"
                  >
                    {copy.labels.tel}{' '}
                    <span className="font-normal text-slate-500">{copy.labels.telOptional}</span>
                  </label>
                  <input
                    id="launch-tel"
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    placeholder={copy.labels.telPlaceholder}
                    value={formState.tel ?? ''}
                    onChange={(e) => handleChange('tel', e.target.value)}
                    aria-invalid={Boolean(errors.tel)}
                    aria-describedby={errors.tel ? 'launch-error-tel' : undefined}
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base sm:text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                      errors.tel ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.tel && (
                    <p
                      id="launch-error-tel"
                      role="alert"
                      className="text-xs font-medium text-red-600"
                    >
                      {errors.tel}
                    </p>
                  )}
                </div>

                {/* Case consentement -> /confidentialite */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="launch-consent"
                    className="flex items-start gap-3 cursor-pointer select-none"
                  >
                    <input
                      id="launch-consent"
                      name="rgpdConsent"
                      type="checkbox"
                      checked={formState.rgpdConsent}
                      onChange={(e) => handleChange('rgpdConsent', e.target.checked)}
                      aria-invalid={Boolean(errors.rgpdConsent)}
                      aria-describedby={errors.rgpdConsent ? 'launch-error-consent' : undefined}
                      className="mt-1 h-5 w-5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB] shrink-0 cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {copy.consentPrefix}
                      <Link
                        to="/confidentialite"
                        className="text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] font-medium"
                      >
                        {copy.consentLink}
                      </Link>
                      {copy.consentSuffix} <span className="text-red-600">*</span>
                    </span>
                  </label>
                  {errors.rgpdConsent && (
                    <p
                      id="launch-error-consent"
                      role="alert"
                      className="text-xs font-medium text-red-600 pl-8"
                    >
                      {errors.rgpdConsent}
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-testid="launch-submit-btn"
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 text-white text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB] cursor-pointer shadow-sm"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>{copy.submitLoading}</span>
                      </>
                    ) : (
                      <>
                        <span>{copy.submitIdle}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    <span>{copy.reassurance}</span>
                  </p>
                </div>
              </form>
            ) : (
              <div
                role="status"
                aria-live="polite"
                data-testid="launch-confirmation"
                className="rounded-2xl border border-emerald-200 bg-emerald-50/75 p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-[#10B981] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5">
                    <h2 className="text-xl font-extrabold text-[#1E293B]">{copy.successTitle}</h2>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {copy.successBody}
                    </p>
                  </div>
                </div>

                {fallbackResult && (
                  <div
                    role="alert"
                    className="rounded-xl border border-amber-300 bg-amber-50/90 p-4 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-[#1E293B]">{copy.fallbackTitle}</p>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {copy.fallbackBody}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 pl-7">
                      <a
                        href={fallbackResult.mailtoUrl}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {copy.fallbackEmailBtn} ({SITE_CONFIG.contactEmail})
                        </span>
                      </a>
                      <a
                        href={`tel:${SITE_CONFIG.contactPhoneE164}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#1E293B] bg-white hover:bg-slate-50 text-[#1E293B] text-xs sm:text-sm font-semibold transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {copy.fallbackCallBtn} {SITE_CONFIG.contactPhoneDisplay}
                        </span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/qui-sommes-nous"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1E293B] bg-white hover:bg-slate-50 text-sm font-semibold text-[#1E293B] transition-colors"
                  >
                    <span>{copy.trustLinkLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/tarifs"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{copy.backPricingLink}</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
