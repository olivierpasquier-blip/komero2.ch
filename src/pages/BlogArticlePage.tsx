import React, { Fragment, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  formatIsoDateToFrNumeric,
  getBlogArticle,
  getRelatedBlogArticles,
  type BlogArticlePath,
  type OptionalStorefrontImage,
} from '../data/blogArticles';
import { trackReportClick, trackReserveSpotClick } from '../lib/analytics';
import { Link } from '../components/Router';

function renderInlineLinks(text: string): React.ReactNode {
  const linkPattern = /\[([^\]]+)\]\((\/[^)]+)\)/g;
  if (!linkPattern.test(text)) {
    return text;
  }
  linkPattern.lastIndex = 0;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIndex = 0;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    parts.push(
      <Link
        key={`link-${keyIndex++}`}
        to={href}
        className="text-[#2563EB] font-medium underline underline-offset-2 decoration-[#2563EB]/40 hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
      >
        {label}
      </Link>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function OptionalStorefrontFigure({ image }: { image?: OptionalStorefrontImage }) {
  const [hidden, setHidden] = useState(false);

  if (!image || !image.available || hidden) {
    return null;
  }

  return (
    <figure className="my-8">
      <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#F8FAFC]">
        <img
          src={image.src}
          alt={image.alt}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHidden(true)}
          className="w-full h-auto block"
        />
      </div>
      <figcaption className="mt-2.5 text-sm text-slate-500 leading-snug">
        {image.caption}
      </figcaption>
    </figure>
  );
}

export function BlogArticlePage({ path }: { path: BlogArticlePath }) {
  const article = getBlogArticle(path);
  const relatedArticles = getRelatedBlogArticles(path);

  return (
    <div className="bg-white">
      <article className="py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Article Header */}
          <header className="max-w-[70ch] mx-auto">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-500">
              <span className="font-medium text-[#2563EB]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.city}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readingTimeMinutes} min de lecture</span>
            </div>

            <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-[#1E293B] leading-[1.18] [text-wrap:balance]">
              {article.h1}
            </h1>

            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-500 tabular-nums">
              <span>Par Olivier Pasquier</span>
              <span aria-hidden="true">·</span>
              <span>
                Publié le{' '}
                <time dateTime={article.datePublished}>
                  {formatIsoDateToFrNumeric(article.datePublished)}
                </time>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Mis à jour le{' '}
                <time dateTime={article.dateModified}>
                  {formatIsoDateToFrNumeric(article.dateModified)}
                </time>
              </span>
            </p>
          </header>

          {/* Priority 16/9 Header Illustration */}
          <figure className="mt-8 sm:mt-10 max-w-4xl mx-auto">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC]">
              <img
                src={article.headerImage.src}
                alt={article.headerImage.alt}
                width={article.headerImage.width}
                height={article.headerImage.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover block"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-500 text-center">
              {article.headerImage.caption}
            </figcaption>
          </figure>

          {/* Editorial Body (~70ch measure) */}
          <div className="mt-10 max-w-[70ch] mx-auto">
            {article.transparencyNotice && (
              <p className="mb-6 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-600">
                {article.transparencyNotice}
              </p>
            )}

            <p className="text-base sm:text-[18px] text-slate-700 leading-[1.75]">
              {renderInlineLinks(article.intro)}
            </p>

            {article.authorNote && (
              <p className="mt-5 text-base sm:text-[18px] text-slate-700 leading-[1.75]">
                {renderInlineLinks(article.authorNote)}
              </p>
            )}

            {article.topCallout && (
              <aside
                aria-label="Bilan Google gratuit"
                className="mt-6 rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] p-5 sm:p-6"
              >
                <p className="text-lg font-bold text-[#1E293B] leading-snug">
                  {article.topCallout.title}
                </p>
                <p className="mt-1.5 text-base text-slate-700 leading-relaxed">
                  {article.topCallout.text}
                </p>
                <Link
                  to="/#audit-gratuit"
                  className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                >
                  <span>{article.topCallout.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </aside>
            )}

            {/* Clickable Table of Contents */}
            <nav
              aria-label="Sommaire de l’article"
              className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6"
            >
              <p className="text-sm font-semibold text-[#1E293B]">Sommaire</p>
              <ol className="mt-3 space-y-2 text-sm text-slate-700 list-decimal list-inside">
                {article.sections.map((section) => (
                  <li key={section.id} className="leading-snug">
                    <a
                      href={`#${section.id}`}
                      className="text-slate-700 hover:text-[#2563EB] hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                {article.faq && article.faq.length > 0 && (
                  <li className="leading-snug">
                    <a
                      href="#faq"
                      className="text-slate-700 hover:text-[#2563EB] hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                    >
                      FAQ
                    </a>
                  </li>
                )}
              </ol>
            </nav>

            {/* Sections */}
            <div className="mt-10 space-y-10">
              {article.sections.map((section, sectionIndex) => (
                <Fragment key={section.id}>
                {article.sections.length >= 3 && sectionIndex === Math.floor(article.sections.length / 2) && (
                  <aside
                    data-testid="article-mid-cta"
                    aria-label="Votre commerce face à ses voisins"
                    className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 sm:p-6 space-y-3"
                  >
                    <p className="text-xl font-bold text-[#1E293B] leading-snug">
                      Et votre commerce, où en est-il face à ses voisins&nbsp;?
                    </p>
                    <p className="text-base text-slate-700 leading-relaxed">
                      Votre note, vos avis et le premier point à corriger, par e-mail sous 24&nbsp;h.
                    </p>
                    <Link
                      to="/#audit-gratuit"
                      onClick={() => trackReportClick(`blog_milieu_${article.slug}`)}
                      className="inline-flex items-center justify-center text-center min-h-[48px] px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-semibold transition-colors"
                    >
                      Recevoir mon Radar Quartier gratuit
                    </Link>
                    <p>
                      <Link
                        to="/veille-concurrence"
                        className="inline-flex items-center min-h-[44px] font-semibold text-[#1D4ED8] underline underline-offset-4"
                      >
                        Voir où vous en êtes face à vos voisins
                      </Link>
                    </p>
                  </aside>
                )}
                <section
                  id={section.id}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2 className="text-2xl font-bold tracking-tight text-[#1E293B] leading-snug">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base sm:text-[17px] text-slate-700 leading-[1.75]"
                    >
                      {renderInlineLinks(paragraph)}
                    </p>
                  ))}

                  {section.table && (
                    <div className="my-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                      <table className="w-full text-left border-collapse text-sm sm:text-base">
                        <thead>
                          <tr className="bg-[#F8FAFC] border-b border-slate-200">
                            <th
                              scope="col"
                              className="py-3 px-4 font-semibold text-[#1E293B]"
                            >
                              {section.table.headers[0]}
                            </th>
                            <th
                              scope="col"
                              className="py-3 px-4 font-semibold text-[#1E293B]"
                            >
                              {section.table.headers[1]}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/80">
                          {section.table.rows.map(([holiday, date], rowIdx) => (
                            <tr key={rowIdx} className="hover:bg-[#F8FAFC]/70 transition-colors">
                              <td className="py-3 px-4 font-medium text-[#1E293B]">
                                {holiday}
                              </td>
                              <td className="py-3 px-4 text-slate-700 tabular-nums">
                                {date}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.paragraphsAfterTable?.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base sm:text-[17px] text-slate-700 leading-[1.75]"
                    >
                      {renderInlineLinks(paragraph)}
                    </p>
                  ))}

                  {section.listItems &&
                    (section.listOrdered ? (
                      <ol className="space-y-3 pl-5 list-decimal text-base sm:text-[17px] text-slate-700 leading-[1.75]">
                        {section.listItems.map((item, idx) => (
                          <li key={idx} className="pl-1">
                            {renderInlineLinks(item)}
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="space-y-3 pl-5 list-disc text-base sm:text-[17px] text-slate-700 leading-[1.75]">
                        {section.listItems.map((item, idx) => (
                          <li key={idx} className="pl-1">
                            {renderInlineLinks(item)}
                          </li>
                        ))}
                      </ul>
                    ))}

                  {section.paragraphsAfterList?.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base sm:text-[17px] text-slate-700 leading-[1.75]"
                    >
                      {renderInlineLinks(paragraph)}
                    </p>
                  ))}

                  {section.models && (
                    <div className="space-y-4 pt-1">
                      {section.models.map((model, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-2"
                        >
                          <h3 className="text-base font-semibold text-[#1E293B]">
                            {model.heading}
                          </h3>
                          <p className="text-base text-slate-700 leading-[1.7]">
                            {renderInlineLinks(model.text)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.inlineImage && (
                    <figure className="pt-4">
                      <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#F8FAFC]">
                        <img
                          src={section.inlineImage.src}
                          alt={section.inlineImage.alt}
                          width={section.inlineImage.width}
                          height={section.inlineImage.height}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto block"
                        />
                      </div>
                      <figcaption className="mt-2.5 text-sm text-slate-500 leading-snug">
                        {section.inlineImage.caption}
                      </figcaption>
                    </figure>
                  )}

                  <OptionalStorefrontFigure image={section.optionalStorefrontImage} />
                </section>
                </Fragment>
              ))}

              {article.faq && article.faq.length > 0 && (
                <section id="faq" className="scroll-mt-24 space-y-5">
                  <h2 className="text-2xl font-bold tracking-tight text-[#1E293B] leading-snug">
                    FAQ
                  </h2>
                  <div className="space-y-4">
                    {article.faq.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-2"
                      >
                        <h3 className="text-base font-semibold text-[#1E293B]">
                          {item.question}
                        </h3>
                        <p className="text-base text-slate-700 leading-[1.7]">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Encadré de fin d’article, identique partout */}
            <aside
              aria-label="Radar Quartier gratuit"
              className="mt-12 rounded-2xl bg-[#11223E] text-white p-6 sm:p-8"
            >
              <p className="text-xl sm:text-2xl font-bold text-white leading-snug [text-wrap:balance]">
                Et votre commerce, où en est-il face à ses voisins&nbsp;?
              </p>
              <p className="mt-2.5 text-base text-slate-300 leading-relaxed">
                Votre Radar Quartier compare votre note et vos avis Google à ceux de 3 concurrents
                proches, avec une réponse prête à copier et le premier point à corriger sur votre
                fiche.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  to="/#audit-gratuit"
                  onClick={() => trackReportClick(`blog_fin_${article.slug}`)}
                  className="inline-flex items-center justify-center text-center min-h-[48px] px-5 py-3 rounded-lg bg-[#10B981] hover:bg-[#34D399] text-[#06281D] text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Recevoir mon Radar Quartier gratuit
                </Link>
                <Link
                  to="/lancement"
                  onClick={() => trackReserveSpotClick(`blog_${article.slug}`)}
                  className="inline-flex items-center min-h-[44px] font-semibold text-white underline underline-offset-4"
                >
                  Essayer 30 jours gratuitement
                </Link>
              </div>
              <p className="mt-3 text-sm text-slate-300">30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire</p>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Articles ("À lire aussi") */}
      <section
        aria-labelledby="related-articles-heading"
        className="bg-[#F8FAFC] border-t border-slate-200/80 py-14"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="related-articles-heading"
              className="text-2xl font-bold tracking-tight text-[#1E293B]"
            >
              À lire aussi
            </h2>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:underline"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Tous les articles du blog</span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {relatedArticles.map((related) => (
              <article
                key={related.path}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 transition-colors"
              >
                <Link
                  to={related.path}
                  className="block aspect-[16/9] bg-[#F8FAFC] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                >
                  <img
                    src={related.headerImage.src}
                    alt={related.headerImage.alt}
                    width={related.headerImage.width}
                    height={related.headerImage.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </Link>

                <div className="flex flex-col flex-1 p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-[#2563EB]">{related.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={related.datePublished}>{related.dateLabelFr}</time>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-[#1E293B] leading-snug">
                    <Link
                      to={related.path}
                      className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:underline"
                    >
                      {related.h1}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {related.excerpt}
                  </p>
                  <div className="mt-auto pt-4">
                    <div className="pt-3 border-t border-slate-100">
                      <Link
                        to={related.path}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                      >
                        <span>Lire l&apos;article</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
