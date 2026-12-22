import { ArrowRight, Briefcase, Globe, MapPin } from 'lucide-react';
import type { Language } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { trackReserveSpotClick } from '../lib/analytics';
import { Link } from '../components/Router';
import { TeamAvatar } from '../components/TeamAvatar';

interface TeamCopy {
  kicker: string;
  h1: string;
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
    h1: 'Fait par des gens du terrain, pour les commerçants',
    olivierName: 'Olivier Pasquier',
    olivierRole: 'Fondateur',
    olivierAlt: 'Olivier Pasquier, fondateur de Komero',
    olivierBio:
      'J’ai 15 ans d’expérience dans le retail spécialisé, en France et en Suisse. J’ai dirigé des magasins, puis encadré des commerces à Genève et à Vésenaz : je connais le quotidien des commerçants romands, l’exigence d’accueil et de qualité de la clientèle suisse. J’y ai appris qu’un client revient quand on l’a bien accueilli, et qu’il oublie vite quand personne ne lui répond. Seulement, en magasin, on n’a pas le temps de répondre à chaque avis Google, de poster sur Instagram ou de rappeler chaque appel manqué. J’ai créé Komero pour ça. Ma passion reste la relation client : émerveiller chaque client à chaque visite. Je suis basé à Lyon.',
    mathieuName: 'Mathieu Guillemot',
    mathieuRole: 'Directeur technique',
    mathieuAlt: 'Mathieu Guillemot, directeur technique de Komero',
    mathieuBio:
      'Ingénieur chef de projet, Mathieu est spécialisé dans la création de logiciels pour les entreprises : concevoir des outils fiables, simples à prendre en main et pensés pour le quotidien des équipes. Chez Komero, il pilote toute la partie technique — de l’architecture de l’assistant à la sécurité de vos données, en passant par la fiabilité des envois et la qualité des réponses préparées pour vos clients. Son exigence : un outil fluide qui fonctionne sans accroc, pour que vous n’ayez jamais à vous soucier de la technique. Formé à l’École supérieure de Chimie Physique Électronique de Lyon (CPE Lyon), il est basé à Lyon.',
    conclusion:
      'Un commerçant pour comprendre vos journées, un technicien pour que ça marche. Komero vous rend le temps de soigner vos clients.',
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
    h1: 'Von Menschen aus der Praxis, für Ladeninhaber gemacht',
    olivierName: 'Olivier Pasquier',
    olivierRole: 'Gründer',
    olivierAlt: 'Olivier Pasquier, Gründer von Komero',
    olivierBio:
      'Ich habe 15 Jahre Erfahrung im Fachhandel in Frankreich und der Schweiz. Ich habe Geschäfte geleitet und später Läden in Genf und Vésenaz begleitet: Ich kenne den Alltag der Geschäfte in der Schweiz sowie die hohen Ansprüche der Schweizer Kundschaft an Empfang und Qualität. Dabei habe ich gelernt, dass Kundinnen und Kunden wiederkommen, wenn man sie herzlich empfängt — und schnell vergessen, wenn niemand antwortet. Nur fehlt im Laden die Zeit, jede Google-Bewertung zu beantworten, auf Instagram zu posten oder jeden verpassten Anruf zurückzurufen. Genau dafür habe ich Komero gegründet. Meine Leidenschaft bleibt die Kundenbeziehung: jeden Besuch zu einem besonderen Moment machen. Ich bin in Lyon ansässig.',
    mathieuName: 'Mathieu Guillemot',
    mathieuRole: 'Technischer Leiter',
    mathieuAlt: 'Mathieu Guillemot, technischer Leiter von Komero',
    mathieuBio:
      'Als Projektingenieur ist Mathieu auf die Entwicklung von Unternehmenssoftware spezialisiert: zuverlässige, einfach zu bedienende Tools, die für den Arbeitsalltag von Teams konzipiert sind. Bei Komero leitet er den gesamten technischen Bereich — von der Architektur des Assistenten über die Sicherheit Ihrer Daten bis hin zur Zuverlässigkeit der Sendungen und der Qualität der für Ihre Kundschaft vorbereiteten Antworten. Sein Anspruch: ein reibungsloses Werkzeug, das verlässlich funktioniert, damit Sie sich nie um die Technik kümmern müssen. Ausgebildet an der École supérieure de Chimie Physique Électronique de Lyon (CPE Lyon), ist er in Lyon ansässig.',
    conclusion:
      'Ein Händler, der Ihren Alltag versteht, ein Techniker, damit alles zuverlässig läuft. Komero gibt Ihnen die Zeit zurück, sich um Ihre Kundschaft zu kümmern.',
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
    h1: 'Built by field practitioners, for independent shopkeepers',
    olivierName: 'Olivier Pasquier',
    olivierRole: 'Founder',
    olivierAlt: 'Olivier Pasquier, founder of Komero',
    olivierBio:
      'I have 15 years of experience in specialty retail across France and Switzerland. I managed stores and then oversaw shops in Geneva and Vésenaz: I know the daily reality of Swiss shopkeepers and the high standards of welcome and quality expected by Swiss customers. I learned that a customer comes back when warmly welcomed, and quickly moves on when no one replies. Yet in a busy shop, there is no time to answer every Google review, post on Instagram, or return every missed call. That is why I created Komero. My passion remains customer care: delighting every customer on every visit. I am based in Lyon.',
    mathieuName: 'Mathieu Guillemot',
    mathieuRole: 'Chief Technology Officer',
    mathieuAlt: 'Mathieu Guillemot, Chief Technology Officer of Komero',
    mathieuBio:
      'A project engineer, Mathieu specializes in building business software: designing reliable, easy-to-use tools crafted for teams’ everyday work. At Komero, he oversees the entire technical side — from the assistant’s architecture and the security of your data to delivery reliability and the quality of the replies prepared for your customers. His standard: a smooth tool that works without a hitch, so you never have to worry about technology. Trained at the École supérieure de Chimie Physique Électronique de Lyon (CPE Lyon), he is based in Lyon.',
    conclusion:
      'A merchant who understands your days, an engineer who makes it work reliably. Komero gives you back the time to look after your customers.',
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
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-bold transition-colors whitespace-nowrap"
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
