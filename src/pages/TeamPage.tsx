import { ArrowRight, Briefcase, Globe, MapPin } from 'lucide-react';
import type { Language } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { trackReserveSpotClick } from '../lib/analytics';
import { Link } from '../components/Router';
import { TeamAvatar } from '../components/TeamAvatar';

interface TeamCopy {
  kicker: string;
  h1: string;
  intro: string;
  olivierName: string;
  olivierRole: string;
  olivierAlt: string;
  olivierBio: string;
  mathieuName: string;
  mathieuRole: string;
  mathieuAlt: string;
  mathieuBio: string;
  conclusion: string;
  landmarks: readonly [string, string, string];
  ctaLabel: string;
  ctaSubnote: string;
}

const TEAM_COPY: Record<Language, TeamCopy> = {
  fr: {
    kicker: 'Qui sommes-nous',
    h1: 'Né derrière un comptoir, construit par un ingénieur',
    intro: 'Un commerçant doit pouvoir donner son énergie à ses clients, pas ses soirées à sa communication. Komero est né de cette conviction.',
    olivierName: 'Olivier Pasquier',
    olivierRole: 'Fondateur',
    olivierAlt: 'Olivier Pasquier, fondateur de Komero',
    olivierBio:
      'J’ai passé 15 ans dans le commerce spécialisé, en France et en Suisse : directeur de magasin, puis responsable de commerces à Genève et à Vésenaz. J’y ai appris une chose : un client revient quand on l’a bien accueilli, et il oublie vite quand personne ne lui répond. Les avis, les photos, les rappels, je les gardais pour après la fermeture. Et après la fermeture, on est fatigué. J’ai créé Komero pour que cela ne passe plus à la trappe. Ma passion reste la relation client : émerveiller chaque client, à chaque visite. Je suis basé à Lyon.',
    mathieuName: 'Mathieu Guillemot',
    mathieuRole: 'Directeur technique',
    mathieuAlt: 'Mathieu Guillemot, directeur technique de Komero',
    mathieuBio:
      'Ingénieur chef de projet, Mathieu crée des logiciels pour les entreprises. Chez Komero, il s’occupe de tout ce que vous ne voyez pas : relier Google, Instagram, Facebook et vos SMS, vérifier que chaque envoi part bien, protéger vos données. Son exigence : que vous n’ayez jamais à penser à la technique. Formé à l’École supérieure de Chimie Physique Électronique de Lyon (CPE Lyon), il est basé à Lyon.',
    conclusion:
      'Un expert du retail, un spécialiste du logiciel : un outil pensé pour votre magasin.',
    landmarks: [
      '15 ans de retail spécialisé',
      'France et Suisse',
      'Basé à Lyon, déplacements en Suisse romande',
    ],
    ctaLabel: 'Essayer 30 jours gratuitement',
    ctaSubnote:
      '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique.',
  },
  de: {
    kicker: 'Über uns',
    h1: 'Hinter der Theke entstanden, von einem Ingenieur gebaut',
    intro: 'Wer einen Laden führt, soll seine Energie den Kunden schenken, und nicht die Abende dem Marketing. Aus dieser Überzeugung ist Komero entstanden.',
    olivierName: 'Olivier Pasquier',
    olivierRole: 'Gründer',
    olivierAlt: 'Olivier Pasquier, Gründer von Komero',
    olivierBio:
      'Ich war 15 Jahre im Fachhandel tätig, in Frankreich und in der Schweiz: zuerst als Filialleiter, danach verantwortlich für Geschäfte in Genf und Vésenaz. Dabei habe ich eines gelernt: Kunden kommen wieder, wenn man sie gut empfängt, und sie vergessen schnell, wenn niemand antwortet. Bewertungen, Fotos, Rückrufe habe ich auf den Feierabend verschoben. Und am Feierabend ist man müde. Ich habe Komero gegründet, damit das nicht mehr liegen bleibt. Meine Leidenschaft bleibt die Beziehung zum Kunden: jeden Besuch zu einem schönen Moment machen. Ich lebe in Lyon.',
    mathieuName: 'Mathieu Guillemot',
    mathieuRole: 'Technischer Leiter',
    mathieuAlt: 'Mathieu Guillemot, technischer Leiter von Komero',
    mathieuBio:
      'Der Projektingenieur Mathieu entwickelt Software für Unternehmen. Bei Komero kümmert er sich um alles, was Sie nicht sehen: Google, Instagram, Facebook und Ihre SMS verbinden, prüfen, dass jede Nachricht ankommt, Ihre Daten schützen. Sein Anspruch: Sie sollen nie an die Technik denken müssen. Ausgebildet an der École supérieure de Chimie Physique Électronique de Lyon (CPE Lyon), lebt er in Lyon.',
    conclusion:
      'Ein Retail-Experte, ein Software-Spezialist: ein Werkzeug, gemacht für Ihr Geschäft.',
    landmarks: [
      '15 Jahre Erfahrung im Fachhandel',
      'Frankreich und Schweiz',
      'Sitz in Lyon, Besuche in der Westschweiz',
    ],
    ctaLabel: '30 Tage kostenlos testen',
    ctaSubnote:
      '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp.',
  },
  en: {
    kicker: 'About us',
    h1: 'Born behind a counter, built by an engineer',
    intro: 'Shopkeepers should give their energy to their customers, not their evenings to marketing. Komero was born from that conviction.',
    olivierName: 'Olivier Pasquier',
    olivierRole: 'Founder',
    olivierAlt: 'Olivier Pasquier, founder of Komero',
    olivierBio:
      'I spent 15 years in specialty retail, in France and Switzerland: store manager, then in charge of shops in Geneva and Vésenaz. It taught me one thing: customers come back when they are well received, and forget quickly when nobody replies. Reviews, photos, callbacks, I used to leave them until after closing. And after closing, you are tired. I created Komero so that they no longer fall through the cracks. My passion is still customer care: delighting every customer, on every visit. I am based in Lyon.',
    mathieuName: 'Mathieu Guillemot',
    mathieuRole: 'Chief Technology Officer',
    mathieuAlt: 'Mathieu Guillemot, Chief Technology Officer of Komero',
    mathieuBio:
      'A project engineer, Mathieu builds software for businesses. At Komero, he takes care of everything you do not see: connecting Google, Instagram, Facebook and your SMS, checking that every message goes out, protecting your data. His standard: you should never have to think about the technology. Trained at the École supérieure de Chimie Physique Électronique de Lyon (CPE Lyon), he is based in Lyon.',
    conclusion:
      'A retail expert and a software specialist: a tool designed for your shop.',
    landmarks: [
      '15 years in specialty retail',
      'France and Switzerland',
      'Based in Lyon, visits across French-speaking Switzerland',
    ],
    ctaLabel: 'Try 30 days free',
    ctaSubnote:
      '30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days.',
  },
};

const LANDMARK_ICONS = [Briefcase, Globe, MapPin] as const;

export function TeamPage() {
  const { language } = useLanguage();
  const copy = TEAM_COPY[language];

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white border-b border-slate-100 py-12 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <header className="max-w-3xl mx-auto text-center space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">{copy.kicker}</p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#1E293B] leading-[1.12] text-balance">
              {copy.h1}
            </h1>
            <p className="text-lg text-slate-700 leading-relaxed">{copy.intro}</p>
          </header>

          {/* 2 blocs côte à côte sur desktop, empilés sur mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Bloc 1 — Olivier Pasquier */}
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col space-y-5">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 text-center sm:text-left">
                <TeamAvatar
                  src="/images/olivier-pasquier.jpg"
                  webpSrc="/images/olivier-pasquier.webp"
                  alt={copy.olivierAlt}
                  size="lg"
                />
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B]">
                    {copy.olivierName}
                  </h2>
                  <p className="text-sm font-semibold text-[#2563EB]">{copy.olivierRole}</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {copy.olivierBio}
              </p>
            </article>

            {/* Bloc 2 — Mathieu Guillemot */}
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col space-y-5">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 text-center sm:text-left">
                <TeamAvatar
                  src="/images/mathieu-guillemot.jpg"
                  webpSrc="/images/mathieu-guillemot.webp"
                  alt={copy.mathieuAlt}
                  size="lg"
                />
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B]">
                    {copy.mathieuName}
                  </h2>
                  <p className="text-sm font-semibold text-[#2563EB]">{copy.mathieuRole}</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {copy.mathieuBio}
              </p>
            </article>
          </div>

          {/* 3 repères */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {copy.landmarks.map((label, idx) => {
              const Icon = LANDMARK_ICONS[idx];
              return (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 flex items-center gap-3.5"
                >
                  <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#2563EB] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-bold text-[#1E293B]">{label}</p>
                </div>
              );
            })}
          </div>

          {/* Conclusion + CTA */}
          <div className="rounded-2xl bg-[#11223E] text-white p-7 sm:p-10 text-center space-y-5">
            <p className="max-w-2xl mx-auto text-lg sm:text-xl font-bold leading-relaxed text-white text-balance">
              {copy.conclusion}
            </p>
            <div className="space-y-2.5 pt-1">
              <Link
                to="/lancement"
                onClick={() => trackReserveSpotClick('team_page')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-bold transition-colors sm:whitespace-nowrap"
              >
                {copy.ctaLabel}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <p className="text-xs sm:text-sm text-slate-300">{copy.ctaSubnote}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
