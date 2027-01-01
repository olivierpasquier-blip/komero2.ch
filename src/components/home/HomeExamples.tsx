import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from '../Router';

/** Blocs d’exemple de l’accueil : avant / après, puis une situation par métier. */

export interface BeforeAfterCopy {
  title: string;
  label: string;
  beforeTitle: string;
  before: readonly string[];
  afterTitle: string;
  after: readonly string[];
}

export interface TradeExample {
  id: string;
  tab: string;
  problem: string;
  messageLabel: string;
  message: string;
  link: { label: string; href: string };
}

export interface TradesCopy {
  title: string;
  label: string;
  tabsLabel: string;
  items: readonly TradeExample[];
}

const WRAP = 'max-w-[1200px] mx-auto px-5 sm:px-6';
const H2 =
  'font-extrabold tracking-[-0.02em] leading-[1.14] text-[clamp(1.75rem,3.4vw,2.6rem)] text-balance text-[#11223E]';
const TAG = 'inline-block rounded-md bg-amber-100 px-2.5 py-1 text-[15px] font-bold text-amber-900';

export function BeforeAfter({ copy }: { copy: BeforeAfterCopy }) {
  return (
    <section data-home-section="before-after" className="bg-white">
      <div className={`${WRAP} py-12 lg:py-20 space-y-7`}>
        <div className="space-y-3">
          <p className={TAG}>{copy.label}</p>
          <h2 className={H2}>{copy.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
          <div className="rounded-[20px] border-2 border-[#D5DEEA] bg-[#F6F8FB] p-6 sm:p-8 space-y-4">
            <h3 className="text-2xl font-extrabold text-[#475569]">{copy.beforeTitle}</h3>
            <ul className="space-y-3">
              {copy.before.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="font-bold text-[#B91C1C]">✕</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] border-2 border-[#10B981] bg-[#E7F8F1] p-6 sm:p-8 space-y-4">
            <h3 className="text-2xl font-extrabold text-[#047857]">{copy.afterTitle}</h3>
            <ul className="space-y-3">
              {copy.after.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="font-bold text-[#047857]">✓</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TradeTabs({ copy }: { copy: TradesCopy }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = copy.items.length - 1;
    const next =
      event.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : event.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="fonctionnalites" data-home-section="trades" className="scroll-mt-20 bg-white">
      <div className={`${WRAP} py-12 lg:py-20 space-y-6`}>
        <h2 className={H2}>{copy.title}</h2>
        <div role="tablist" aria-label={copy.tabsLabel} className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {copy.items.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`trade-tab-${item.id}`}
              aria-controls={`trade-panel-${item.id}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`min-h-[54px] min-w-0 rounded-xl border-2 px-2 py-2 text-base font-bold leading-tight cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8] ${
                active === index
                  ? 'border-[#11223E] bg-[#11223E] text-white'
                  : 'border-[#CBD5E1] bg-white text-[#11223E] hover:border-[#11223E]'
              }`}
            >
              {item.tab}
            </button>
          ))}
        </div>
        {/* Tous les textes restent dans la page : Google les lit, l’onglet ne fait que les montrer. */}
        {copy.items.map((item, index) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`trade-panel-${item.id}`}
            aria-labelledby={`trade-tab-${item.id}`}
            hidden={active !== index}
            className="rounded-[20px] border border-[#D5DEEA] bg-[#F6F8FB] p-5 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-start">
              <div className="space-y-4">
                <p className={TAG}>{copy.label}</p>
                <p className="text-xl sm:text-2xl font-bold leading-snug text-[#11223E]">{item.problem}</p>
              </div>
              <div className="space-y-3">
                <p className="font-bold text-[#047857]">{item.messageLabel}</p>
                <p className="rounded-xl border border-[#D5DEEA] bg-white px-4 py-3.5">{item.message}</p>
                <Link
                  to={item.link.href}
                  className="inline-flex items-center min-h-[44px] font-semibold text-[#1D4ED8] underline underline-offset-4"
                >
                  {item.link.label}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
