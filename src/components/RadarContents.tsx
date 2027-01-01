import { Link } from './Router';

export interface RadarContentsProps {
  title: string;
  items: readonly string[];
  cta: string;
  note: string;
  onCtaClick?: () => void;
}

/** Encadré « Ce que contient votre Radar Quartier », avec le lien vers le formulaire. */
export function RadarContents({ title, items, cta, note, onCtaClick }: RadarContentsProps) {
  return (
    <div data-testid="radar-contents" className="rounded-2xl bg-[#11223E] text-white p-6 sm:p-9 space-y-6">
      <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-balance">{title}</h2>
      <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((item, index) => (
          <li key={item} className="flex md:flex-col gap-3.5 text-base sm:text-lg leading-snug">
            <span
              aria-hidden="true"
              className="w-10 h-10 shrink-0 rounded-full bg-[#10B981] text-[#06281D] text-lg font-extrabold flex items-center justify-center"
            >
              {index + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
        <Link
          to="/#audit-gratuit"
          onClick={onCtaClick}
          className="inline-flex items-center justify-center text-center min-h-[54px] px-6 py-3 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#06281D] text-base sm:text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {cta}
        </Link>
        <p className="text-base text-[#B8C6DA]">{note}</p>
      </div>
    </div>
  );
}
