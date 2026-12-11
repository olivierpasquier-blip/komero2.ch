import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function AboutPage() {
  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="space-y-3 border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold text-[#2563EB]">À propos</p>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
            Komero
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Komero est un assistant IA pour commerçants et artisans indépendants. Il prépare les
            réponses à vos avis Google, tient votre fiche Google à jour, rédige vos publications
            Instagram et Facebook à partir d’une photo et, en formule Premium, envoie un SMS
            automatique après un appel manqué. À l’exception de ce SMS automatique, rien n’est
            publié ni envoyé sans votre validation en 1 clic.
          </p>
        </header>

        <div className="space-y-5">
          <article className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E293B]">Identité</h2>
            <dl className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              <div>
                <dt className="font-semibold text-[#1E293B]">Nom</dt>
                <dd>{SITE_CONFIG.brandName}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#1E293B]">Identité</dt>
                <dd>{SITE_CONFIG.legalIdentityFull}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#1E293B]">Date de création de l’activité</dt>
                <dd>23 novembre 2026</dd>
              </div>
            </dl>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E293B]">Coordonnées</h2>
            <div className="space-y-3 text-sm sm:text-base text-slate-600">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.legalAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.contactPhoneE164}`}
                  className="font-semibold text-[#1E293B] hover:text-[#2563EB] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.contactPhoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="font-semibold text-[#1E293B] hover:text-[#2563EB] transition-colors"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
