import { ArrowRight } from 'lucide-react';
import { Link } from './Router';
import { useLanguage } from '../i18n/LanguageContext';

const GUIDES = [
  {
    to: '/blog/repondre-avis-google-lausanne',
    title: 'Gestion des avis Google à Lausanne',
    text: 'Une méthode en quinze minutes par semaine et huit modèles de réponses.',
  },
  {
    to: '/blog/avis-google-valais-commerces-bilingues',
    title: 'Gestion des avis Google en Valais',
    text: 'Répondre en français ou en allemand, selon la région et le client.',
  },
  {
    to: '/blog/recolter-avis-google-suisse-romande',
    title: 'Récolter des avis Google en Suisse romande',
    text: 'Demander un avis au bon moment, dans les règles.',
  },
] as const;

/** Guides du blog sur les avis Google. Les articles existent seulement en français. */
export function ReviewGuides({ className = 'bg-white' }: { className?: string }) {
  const { language } = useLanguage();
  if (language !== 'fr') return null;

  return (
    <section aria-labelledby="guides-avis-titre" className={`${className} py-14 lg:py-16 border-t border-slate-200/80`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 id="guides-avis-titre" className="text-xl sm:text-2xl font-extrabold text-[#1E293B]">
          Avis Google : nos guides pour les commerces romands
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {GUIDES.map((guide) => (
            <Link
              key={guide.to}
              to={guide.to}
              className="group rounded-2xl border border-slate-200 bg-white hover:border-[#2563EB]/60 p-5 flex flex-col gap-2 transition-colors"
            >
              <span className="flex items-start justify-between gap-3 text-base font-bold text-[#1E293B] group-hover:text-[#2563EB]">
                {guide.title}
                <ArrowRight className="w-4 h-4 mt-1 shrink-0 text-[#2563EB]" aria-hidden="true" />
              </span>
              <span className="text-sm text-slate-600 leading-relaxed">{guide.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
