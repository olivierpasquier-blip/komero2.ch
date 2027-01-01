import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { trackLeadSubmit } from '../lib/analytics';
import {
  EMPTY_PROSPECT_FORM,
  getContactSubjects,
  submitProspectLead,
  validateProspectForm,
  type ProspectFormInput,
  type ProspectSubmissionResult,
  type ProspectValidationErrors,
} from '../lib/prospect';
import { Link } from './Router';

const EMAIL_COPY = {
  fr: { label: 'Votre e-mail', done: 'C’est noté\u00a0!', tel: 'Votre téléphone', optional: 'facultatif', urgent: 'Une urgence\u00a0?' },
  de: { label: 'Ihre E-Mail', done: 'Notiert!', tel: 'Ihre Telefonnummer', optional: 'freiwillig', urgent: 'Dringend?' },
  en: { label: 'Your email', done: 'All set!', tel: 'Your phone', optional: 'optional', urgent: 'Urgent?' },
} as const;

export function RadarInlineForm() {
  const { language } = useLanguage();
  const contactCopy = TRANSLATIONS[language].contact;
  const emailCopy = EMAIL_COPY[language];
  const homeCopy = TRANSLATIONS[language].home;
  const auditSubject = getContactSubjects(language)[1];

  const [formState, setFormState] = useState<ProspectFormInput>(() => ({
    ...EMPTY_PROSPECT_FORM,
    sujet: auditSubject,
  }));
  const [errors, setErrors] = useState<ProspectValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fallbackResult, setFallbackResult] = useState<ProspectSubmissionResult | null>(null);

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      sujet: getContactSubjects(language)[1],
    }));
    setErrors({});
  }, [language]);

  const handleFieldChange = <K extends keyof ProspectFormInput>(
    field: K,
    value: ProspectFormInput[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ProspectValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (fallbackResult) {
      setFallbackResult(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFallbackResult(null);

    const payloadInput: ProspectFormInput = {
      ...formState,
      sujet: getContactSubjects(language)[1],
    };

    const validation = validateProspectForm(payloadInput, language, { contactBy: 'email' });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await submitProspectLead(payloadInput, { lang: language });
      if (result.status === 'sent') {
        trackLeadSubmit('radar_suisse');
        setFallbackResult(null);
        setSubmitted(true);
      } else {
        setFallbackResult(result);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormState({
      ...EMPTY_PROSPECT_FORM,
      sujet: getContactSubjects(language)[1],
    });
    setErrors({});
    setFallbackResult(null);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        data-testid="radar-confirmation"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#10B981] text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-[#1E293B]">
              {emailCopy.done}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {homeCopy.radarFormCallbackNote}
            </p>
            <p className="text-sm text-slate-700">
              {emailCopy.urgent}{' '}
              <a
                href={`tel:${SITE_CONFIG.contactPhoneE164}`}
                className="font-bold text-[#1D4ED8] underline whitespace-nowrap"
              >
                {SITE_CONFIG.contactPhoneDisplay}
              </a>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-[#1E293B] transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{contactCopy.newRequestBtn}</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid="radar-inline-form"
      className="space-y-4 text-[#1E293B]"
    >
      <div className="space-y-1.5">
        <label htmlFor="radar-commerce" className="block text-sm font-semibold text-[#1E293B]">
          {contactCopy.labels.commerce} <span className="text-red-600">*</span>
        </label>
        <input
          id="radar-commerce"
          name="commerce"
          type="text"
          required
          autoComplete="organization"
          placeholder={contactCopy.labels.commercePlaceholder}
          value={formState.commerce}
          onChange={(e) => handleFieldChange('commerce', e.target.value)}
          aria-invalid={Boolean(errors.commerce)}
          aria-describedby={errors.commerce ? 'radar-error-commerce' : undefined}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
            errors.commerce ? 'border-red-500' : 'border-slate-300'
          }`}
        />
        {errors.commerce && (
          <p id="radar-error-commerce" role="alert" className="text-xs font-medium text-red-600">
            {errors.commerce}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="radar-code-postal"
            className="block text-sm font-semibold text-[#1E293B]"
          >
            {contactCopy.labels.postal} <span className="text-red-600">*</span>
          </label>
          <input
            id="radar-code-postal"
            name="code_postal"
            type="text"
            required
            autoComplete="postal-code"
            placeholder={contactCopy.labels.postalPlaceholder}
            value={formState.code_postal}
            onChange={(e) => handleFieldChange('code_postal', e.target.value)}
            aria-invalid={Boolean(errors.code_postal)}
            aria-describedby={errors.code_postal ? 'radar-error-code-postal' : undefined}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
              errors.code_postal ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.code_postal && (
            <p
              id="radar-error-code-postal"
              role="alert"
              className="text-xs font-medium text-red-600"
            >
              {errors.code_postal}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="radar-email" className="block text-sm font-semibold text-[#1E293B]">
            {emailCopy.label} <span className="text-red-600">*</span>
          </label>
          <input
            id="radar-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={contactCopy.labels.emailPlaceholder}
            value={formState.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'radar-error-email' : undefined}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
              errors.email ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.email && (
            <p id="radar-error-email" role="alert" className="text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="radar-tel" className="block text-sm font-semibold text-[#1E293B]">
          {emailCopy.tel} <span className="font-normal text-slate-600">({emailCopy.optional})</span>
        </label>
        <input
          id="radar-tel"
          name="tel"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={contactCopy.labels.telPlaceholder}
          value={formState.tel}
          onChange={(e) => handleFieldChange('tel', e.target.value)}
          aria-invalid={Boolean(errors.tel)}
          aria-describedby={errors.tel ? 'radar-error-tel' : undefined}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
            errors.tel ? 'border-red-500' : 'border-slate-300'
          }`}
        />
        {errors.tel && (
          <p id="radar-error-tel" role="alert" className="text-xs font-medium text-red-600">
            {errors.tel}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="radar-consent" className="flex items-start gap-3 cursor-pointer select-none">
          <input
            id="radar-consent"
            name="rgpdConsent"
            type="checkbox"
            checked={formState.rgpdConsent}
            onChange={(e) => handleFieldChange('rgpdConsent', e.target.checked)}
            aria-invalid={Boolean(errors.rgpdConsent)}
            aria-describedby={errors.rgpdConsent ? 'radar-error-consent' : undefined}
            className="mt-1 h-5 w-5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB] shrink-0 cursor-pointer"
          />
          <span className="text-xs text-slate-600 leading-relaxed">
            {contactCopy.consentPrefix.trimEnd()}{' '}
            <Link
              to="/confidentialite"
              className="text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] font-medium"
            >
              {contactCopy.consentPrivacyLink}
            </Link>
            {contactCopy.consentSuffix} <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.rgpdConsent && (
          <p id="radar-error-consent" role="alert" className="text-xs font-medium text-red-600 pl-8">
            {errors.rgpdConsent}
          </p>
        )}
      </div>

      {fallbackResult && (
        <div
          role="alert"
          data-testid="radar-submit-error"
          className="rounded-xl border border-red-200 bg-red-50/90 p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#1E293B]">{contactCopy.fallbackTitle}</p>
              <p className="text-xs text-slate-700 leading-relaxed">{contactCopy.fallbackBody}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pl-7">
            <a
              href={fallbackResult.mailtoUrl}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {contactCopy.fallbackEmailBtn} ({SITE_CONFIG.contactEmail})
              </span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.contactPhoneE164}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1E293B] bg-white hover:bg-slate-50 text-[#1E293B] text-xs font-semibold transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {contactCopy.fallbackCallBtn} {SITE_CONFIG.contactPhoneDisplay}
              </span>
            </a>
          </div>
        </div>
      )}

      <div className="space-y-2.5 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          data-testid="radar-submit-btn"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#10B981] hover:bg-[#34D399] disabled:opacity-70 text-[#06281D] text-sm sm:text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB] cursor-pointer shadow-sm"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{contactCopy.submitLoading}</span>
            </>
          ) : (
            <>
              <span>{homeCopy.primaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-xs text-slate-600 text-center leading-relaxed">
          {homeCopy.radarFormCallbackNote}
        </p>
      </div>
    </form>
  );
}
