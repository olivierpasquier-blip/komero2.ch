/** Aperçu du bilan mensuel Premium : ce que le commerçant reçoit vraiment par e-mail, avec des chiffres inventés. */

export interface MonthlyReportCopy {
  label: string;
  title: string;
  subtitle: string;
  rankingTitle: string;
  ranking: readonly { name: string; rating: string; reviews: number; you?: boolean }[];
  reviewsWord: string;
  activityTitle: string;
  activity: string;
  aiTitle: string;
  ai: string;
  planTitle: string;
  plan: readonly string[];
}

export function MonthlyReportPreview({ copy }: { copy: MonthlyReportCopy }) {
  const max = Math.max(...copy.ranking.map((row) => row.reviews));
  return (
    <div
      data-testid="monthly-report-preview"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6 text-base text-[#1E293B] shadow-[0_24px_60px_-32px_rgba(30,41,59,0.35)]"
    >
      <div className="space-y-2">
        <p className="inline-block rounded-md bg-amber-100 px-2.5 py-1 text-[15px] font-bold text-amber-900">
          {copy.label}
        </p>
        <p className="text-xl sm:text-2xl font-extrabold leading-tight">{copy.title}</p>
        <p className="text-slate-600">{copy.subtitle}</p>
      </div>
      <div className="space-y-3">
        <p className="font-bold">{copy.rankingTitle}</p>
        <ul className="space-y-3">
          {copy.ranking.map((row) => (
            <li key={row.name} className="space-y-1">
              <p className={`flex justify-between gap-3 tabular-nums ${row.you ? 'font-bold text-[#047857]' : ''}`}>
                <span>{row.name}</span>
                <span className="whitespace-nowrap">
                  {row.rating}&nbsp;★ · {row.reviews} {copy.reviewsWord}
                </span>
              </p>
              <span aria-hidden="true" className="block h-2.5 rounded-full bg-slate-100">
                <span
                  className={`block h-full rounded-full ${row.you ? 'bg-[#10B981]' : 'bg-slate-400'}`}
                  style={{ width: `${Math.round((row.reviews / max) * 100)}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-1">
          <p className="font-bold">{copy.activityTitle}</p>
          <p className="text-slate-600">{copy.activity}</p>
        </div>
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-1">
          <p className="font-bold">{copy.aiTitle}</p>
          <p className="text-slate-600">{copy.ai}</p>
        </div>
      </div>
      <div className="rounded-xl bg-[#E7F8F1] p-4 space-y-2">
        <p className="font-bold text-[#047857]">{copy.planTitle}</p>
        <ol className="list-decimal pl-5 space-y-1">
          {copy.plan.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
