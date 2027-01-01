import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const COPY = {
  fr: {
    title: 'Combien de ventes pour rembourser Komero\u00a0?',
    basket: 'Votre panier moyen',
    margin: 'Votre marge, à peu près',
    essentiel: 'Essentiel',
    more: (n: number) => `${n} ${n > 1 ? 'ventes' : 'vente'} de plus par mois`,
    cover: (n: number, plan: string, price: number) => `${n > 1 ? 'couvrent' : 'couvre'} ${plan}, à ${price}\u00a0CHF par mois.`,
    note: (v: string) => `Chaque vente vous laisse environ ${v}\u00a0CHF. C’est un calcul, pas une promesse\u00a0: Komero démarre, et n’a pas encore de résultats clients à vous montrer.`,
  },
  de: {
    title: 'Wie viele Verkäufe, bis Komero bezahlt ist?',
    basket: 'Ihr durchschnittlicher Einkauf',
    margin: 'Ihre Marge, ungefähr',
    essentiel: 'Basis',
    more: (n: number) => `${n} ${n > 1 ? 'Verkäufe' : 'Verkauf'} mehr pro Monat`,
    cover: (n: number, plan: string, price: number) => `${n > 1 ? 'decken' : 'deckt'} ${plan} für ${price} CHF pro Monat.`,
    note: (v: string) => `Pro Verkauf bleiben Ihnen etwa ${v} CHF. Das ist eine Rechnung, kein Versprechen: Komero startet gerade und kann noch keine Kundenergebnisse zeigen.`,
  },
  en: {
    title: 'How many sales pay for Komero?',
    basket: 'Your average sale',
    margin: 'Your margin, roughly',
    essentiel: 'Essential',
    more: (n: number) => `${n} more ${n > 1 ? 'sales' : 'sale'} a month`,
    cover: (n: number, plan: string, price: number) => `${n > 1 ? 'cover' : 'covers'} ${plan}, at ${price} CHF per month.`,
    note: (v: string) => `Each sale leaves you about ${v} CHF. This is a calculation, not a promise: Komero is just starting and has no customer results to show yet.`,
  },
} as const;

/** Combien de ventes de plus couvrent l’abonnement ? Calcul sur la marge, pas sur le chiffre d’affaires. */
export function PaybackCalculator() {
  const { language } = useLanguage();
  const t = COPY[language];
  const [basket, setBasket] = useState(40);
  const [margin, setMargin] = useState(50);
  const perSale = (basket * margin) / 100;
  const fields = [
    { id: 'payback-basket', label: t.basket, value: basket, set: setBasket, min: 5, max: 150, unit: 'CHF' },
    { id: 'payback-margin', label: t.margin, value: margin, set: setMargin, min: 10, max: 90, unit: '%' },
  ];
  const plans = [
    { name: t.essentiel, price: 24 },
    { name: 'Premium', price: 59 },
  ];
  return (
    <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 lg:grid-cols-2">
      <div className="space-y-5">
        <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#1E293B] sm:text-3xl">{t.title}</h2>
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="flex justify-between gap-3 text-base font-semibold text-[#1E293B]">
              <span>{f.label}</span>
              <span className="whitespace-nowrap tabular-nums">{f.value}&nbsp;{f.unit}</span>
            </label>
            <input
              id={f.id}
              type="range"
              min={f.min}
              max={f.max}
              step={5}
              value={f.value}
              onChange={(e) => f.set(Number(e.target.value))}
              className="mt-2 h-8 w-full cursor-pointer accent-[#1D4ED8]"
            />
          </div>
        ))}
      </div>
      <div className="space-y-4" aria-live="polite">
        {plans.map((plan) => {
          const sales = Math.ceil(plan.price / perSale);
          return (
            <p key={plan.name} className="border-t border-slate-200 pt-4 text-lg text-[#1E293B]">
              <strong className="block text-3xl font-extrabold text-[#047857]">{t.more(sales)}</strong>{' '}
              {t.cover(sales, plan.name, plan.price)}
            </p>
          );
        })}
        <p className="text-base leading-relaxed text-slate-600">{t.note(perSale.toFixed(2))}</p>
      </div>
    </div>
  );
}
