import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BLOG_ARTICLES } from '../data/blogArticles';
import { trackReserveSpotClick } from '../lib/analytics';
import { Link } from '../components/Router';

export function BlogIndexPage() {
  const remaining = SITE_CONFIG.launchOfferRemainingSpots;
  const total = SITE_CONFIG.launchOfferTotalSpots;
  const spotsLabel = `Il reste ${remaining} ${remaining > 1 ? 'places' : 'place'} sur ${total}`;

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F8FAFC] border-b border-slate-200/80 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#2563EB] mb-3">
              Guides pratiques · Suisse romande
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#1E293B] leading-[1.15] [text-wrap:balance]">
              Blog Komero : avis Google et visibilité locale en Suisse romande
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[65ch]">
              Méthodes concrètes pour les commerçants et artisans indépendants de Genève, Lausanne,
              Fribourg et de toute la Suisse romande : fiche Google, réponses aux avis et réseaux
              sociaux.
            </p>
          </div>
        </div>
      </section>

      {/* Articles grid */}
      <section aria-label="Articles du blog" className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {BLOG_ARTICLES.map((article, index) => (
              <article
                key={article.path}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden transition-colors hover:border-slate-300"
              >
                <Link
                  to={article.path}
                  className="block aspect-[16/9] bg-[#F8FAFC] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                >
                  <img
                    src={article.headerImage.src}
                    alt={article.headerImage.alt}
                    width={article.headerImage.width}
                    height={article.headerImage.height}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </Link>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-[#2563EB]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.datePublished}>{article.dateLabelFr}</time>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.readingTimeMinutes} min</span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-[#1E293B] leading-snug">
                    <Link
                      to={article.path}
                      className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:underline"
                    >
                      {article.h1}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to={article.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                    >
                      <span>Lire l&apos;article</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Launch offer CTA */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#11223E] text-white px-6 py-8 sm:px-10 sm:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-emerald-300 tabular-nums">
                {spotsLabel}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                Arrêt automatique à la fin des 30 jours. Ensuite, si vous choisissez librement de
                continuer : Essentiel à 24 CHF/mois ou Premium à 59 CHF/mois, sans engagement.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/lancement"
                onClick={() => trackReserveSpotClick('blog_index_cta')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11223E] focus-visible:ring-white"
              >
                <span>Essayer 30 jours gratuitement</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/tarifs"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-slate-500 hover:border-slate-300 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11223E] focus-visible:ring-white"
              >
                Voir les tarifs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
