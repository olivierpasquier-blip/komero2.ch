import { CheckCircle2, ImagePlus, Star } from 'lucide-react';
import { Link } from './Router';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../config/siteConfig';

export interface ReviewToPostCopy {
  kicker: string;
  title: string;
  intro: string;
  steps: Array<{ title: string; body: string }>;
  note: string;
  ctaLabel: string;
  squareAlt: string;
  storyAlt: string;
  exampleLabel: string;
}

export const REVIEW_TO_POST_COPY: Record<Language, ReviewToPostCopy> = {
  fr: {
    kicker: 'Vos avis 5 étoiles deviennent vos posts',
    title: 'Un client vous laisse 5\u00a0étoiles\u00a0? Komero en fait un post, vous validez par OUI.',
    intro:
      'Les plus beaux compliments de vos clients restent souvent cachés sur Google. Komero repère chaque nouvel avis 5 étoiles, en tire la meilleure phrase et prépare un visuel à vos couleurs, prêt pour Instagram, Facebook et votre fiche Google.',
    steps: [
      {
        title: 'Un avis 5 étoiles arrive',
        body: 'Komero le repère automatiquement sur votre fiche Google, sans rien à faire de votre côté.',
      },
      {
        title: 'Le visuel est créé',
        body: 'La meilleure phrase de l’avis, le prénom du client, votre nom et vos couleurs, en format post et story.',
      },
      {
        title: 'Vous validez, c’est publié',
        body: 'Rien ne part sans votre accord. Un OUI et le post est publié sur Instagram, Facebook et Google.',
      },
    ],
    note: 'Dans les formules Essentiel et Premium, dans la limite de 30 posts par mois.',
    ctaLabel: 'Voir les réponses aux avis Google',
    squareAlt:
      'Exemple de post Instagram carré créé par Komero à partir d’un avis Google 5 étoiles pour un salon de coiffure lausannois',
    storyAlt: 'Exemple de story Instagram créée par Komero à partir d’un avis Google 5 étoiles',
    exampleLabel: 'Exemple de visuel',
  },
  de: {
    kicker: 'Ihre 5-Sterne-Bewertungen werden zu Beiträgen',
    title: 'Ein Kunde gibt Ihnen 5\u00a0Sterne? Komero macht daraus einen Beitrag, Sie geben ihn frei.',
    intro:
      'Die schönsten Komplimente Ihrer Kundschaft bleiben oft auf Google versteckt. Komero erkennt jede neue 5-Sterne-Bewertung, wählt den besten Satz aus und gestaltet ein Bild in Ihren Farben, bereit für Instagram, Facebook und Ihr Google-Profil.',
    steps: [
      {
        title: 'Eine 5-Sterne-Bewertung kommt an',
        body: 'Komero erkennt sie automatisch in Ihrem Google-Profil, ohne Aufwand für Sie.',
      },
      {
        title: 'Das Bild wird erstellt',
        body: 'Der beste Satz der Bewertung, der Vorname des Kunden, Ihr Name und Ihre Farben, als Beitrag und als Story.',
      },
      {
        title: 'Sie geben frei, es wird veröffentlicht',
        body: 'Nichts geht ohne Ihr Einverständnis online. Ein JA und der Beitrag erscheint auf Instagram, Facebook und Google.',
      },
    ],
    note: 'In den Paketen Basis und Premium, im Rahmen von 30 Beiträgen pro Monat.',
    ctaLabel: 'Antworten auf Google-Bewertungen ansehen',
    squareAlt:
      'Beispiel eines quadratischen Instagram-Beitrags, den Komero aus einer 5-Sterne-Google-Bewertung für einen Coiffeursalon erstellt hat',
    storyAlt: 'Beispiel einer Instagram-Story, die Komero aus einer 5-Sterne-Google-Bewertung erstellt hat',
    exampleLabel: 'Beispielbild (Französisch)',
  },
  en: {
    kicker: 'Your 5-star reviews become your posts',
    title: 'A customer leaves you 5\u00a0stars? Komero turns it into a post, you approve it.',
    intro:
      'Your customers’ best compliments often stay hidden on Google. Komero spots every new 5-star review, picks its best sentence and designs a visual in your colours, ready for Instagram, Facebook and your Google profile.',
    steps: [
      {
        title: 'A 5-star review comes in',
        body: 'Komero picks it up from your Google profile automatically, with nothing for you to do.',
      },
      {
        title: 'The visual is created',
        body: 'The best sentence of the review, the customer’s first name, your shop name and colours, as a post and a story.',
      },
      {
        title: 'You approve, it is published',
        body: 'Nothing goes out without your approval. One YES and the post appears on Instagram, Facebook and Google.',
      },
    ],
    note: 'In the Essential and Premium plans, within the 30 posts per month.',
    ctaLabel: 'See Google review replies',
    squareAlt:
      'Example of a square Instagram post created by Komero from a 5-star Google review for a hair salon',
    storyAlt: 'Example of an Instagram story created by Komero from a 5-star Google review',
    exampleLabel: 'Example visual (French)',
  },
};

const STEP_ICONS = [Star, ImagePlus, CheckCircle2] as const;

interface ReviewToPostShowcaseProps {
  /** Lien vers la page détaillée ; laisser vide pour masquer le bouton (ex. sur la page elle-même). */
  ctaHref?: string;
  id?: string;
  className?: string;
}

export function ReviewToPostShowcase({
  ctaHref,
  id = 'avis-en-post',
  className = 'bg-white py-16 lg:py-22 border-b border-[#E2E8F0]',
}: ReviewToPostShowcaseProps) {
  const { language } = useLanguage();
  const copy = REVIEW_TO_POST_COPY[language] ?? REVIEW_TO_POST_COPY.fr;

  return (
    <section id={id} className={`scroll-mt-20 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-[#1E3A8A]">{copy.kicker}</p>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-[1.15] text-balance">
              {copy.title}
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">{copy.intro}</p>
            <ol className="space-y-4">
              {copy.steps.map((step, idx) => {
                const Icon = STEP_ICONS[idx] ?? CheckCircle2;
                return (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#285AD7]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-bold text-[#0F172A]">
                        {idx + 1}. {step.title}
                      </p>
                      <p className="text-sm text-[#475569] leading-relaxed">{step.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="text-sm font-medium text-[#047857]">{copy.note}</p>
            {ctaHref ? (
              <Link
                to={ctaHref}
                className="inline-flex items-center rounded-full border border-[#CBD5E1] px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#285AD7] hover:text-[#285AD7] transition-colors"
              >
                {copy.ctaLabel}
              </Link>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            <div className="relative flex items-end justify-center gap-4 sm:gap-6">
              <figure className="w-[58%] max-w-[340px]">
                <img
                  src="/assets/komero-avis-en-post-carre-ch.webp"
                  alt={copy.squareAlt}
                  width={720}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-2xl border border-slate-200 shadow-[0_20px_50px_-24px_rgba(30,41,59,0.35)]"
                />
                <figcaption className="mt-2 text-center text-xs text-slate-500">
                  {copy.exampleLabel} · post
                </figcaption>
              </figure>
              <figure className="w-[36%] max-w-[210px]">
                <div className="rounded-[1.75rem] border-[6px] border-[#121D39] bg-[#121D39] shadow-[0_20px_50px_-20px_rgba(18,29,57,0.45)] overflow-hidden">
                  <img
                    src="/assets/komero-avis-en-post-story-ch.webp"
                    alt={copy.storyAlt}
                    width={540}
                    height={960}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-[1.3rem]"
                  />
                </div>
                <figcaption className="mt-2 text-center text-xs text-slate-500">
                  {copy.exampleLabel} · story
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface ReviewToPostBannerCopy {
 badge: string;
 text: string;
 linkLabel: string;
}

export const REVIEW_TO_POST_BANNER_COPY: Record<Language, ReviewToPostBannerCopy> = {
 fr: {
  badge: 'Nouveau',
  text: 'Vos avis Google 5 étoiles deviennent des posts Instagram et Facebook, publiés seulement après votre OUI.',
  linkLabel: 'Voir comment',
 },
 de: {
  badge: 'Neu',
  text: 'Ihre 5-Sterne-Google-Bewertungen werden zu Instagram- und Facebook-Posts, veröffentlicht erst nach Ihrem JA.',
  linkLabel: 'So funktioniert es',
 },
 en: {
  badge: 'New',
  text: 'Your 5-star Google reviews become Instagram and Facebook posts, published only after your YES.',
  linkLabel: 'See how',
 },
};

export function ReviewToPostBanner({ href = '/avis-google-ia' }: { href?: string }) {
 const { language } = useLanguage();
 const copy = REVIEW_TO_POST_BANNER_COPY[language] ?? REVIEW_TO_POST_BANNER_COPY.fr;
 return (
  <aside aria-label={copy.badge} className="bg-[#121D39] text-white">
   <Link
    to={href}
    className="group max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm sm:text-[15px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0CAD77]"
   >
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0CAD77] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide">
     <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
     {copy.badge}
    </span>
    <span>{copy.text}</span>
    <span className="font-semibold text-[#6EE7B7] underline-offset-4 group-hover:underline">
     {copy.linkLabel} →
    </span>
   </Link>
  </aside>
 );
}
