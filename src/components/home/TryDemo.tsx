import React, { useRef, useState } from 'react';
import { useRouter } from '../Router';
import { DEMO_JOBS, DEMO_UI, type DemoUi, type Job, type JobId, type Review } from './tryDemoCopy';
import {
  CalendarDays, Camera, CheckCircle2, Flame, Heart, LayoutGrid, MessageCircle, MessageSquareQuote,
  PhoneMissed, Send, Sparkles, Star, TriangleAlert, Zap,
} from 'lucide-react';

/**
 * Démonstration cliquable. L’écran de gauche reprend l’appli Komero sur téléphone
 * (barre d’onglets, cartes, libellés). Commerces, clients et messages sont inventés.
 */
type SceneId = 'avis' | 'appel' | 'ferie' | 'photo' | 'offre';

const SCENES: { id: SceneId; end: number }[] = [
  { id: 'avis', end: 1 },
  { id: 'appel', end: 3 },
  { id: 'ferie', end: 1 },
  { id: 'photo', end: 2 },
  { id: 'offre', end: 1 },
];
/** Onglets de l’appli. Chacun ouvre la situation correspondante. */
const NAV: { icon: typeof Star; scene?: SceneId }[] = [
  { icon: LayoutGrid, scene: 'ferie' },
  { icon: MessageSquareQuote, scene: 'avis' },
  { icon: Camera, scene: 'photo' },
  { icon: MessageCircle, scene: 'appel' },
  { icon: Zap, scene: 'offre' },
  { icon: Flame },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-600';
const CARD = 'rounded-3xl border border-slate-200 bg-white p-4 shadow-sm';
const BTN = `inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-semibold text-white cursor-pointer ${FOCUS}`;
const GREEN = `${BTN} bg-emerald-700 hover:bg-emerald-800`;
const INDIGO = `${BTN} bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700`;
const AMBER = `${BTN} bg-[#B45309] hover:bg-[#92400E]`;
const OUTLINE = `inline-flex w-full min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-[15px] font-semibold text-slate-800 cursor-pointer hover:bg-slate-50 ${FOCUS}`;
const TITLE = 'font-display text-[21px] font-bold leading-tight tracking-tight text-slate-900';
const SMALL = 'text-[13px] text-slate-600';
const AREA = `mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-[15px] leading-normal text-slate-800 ${FOCUS}`;
const BUBBLE = 'max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-snug';

function Stars({ count }: { count: number }) {
  const t = DEMO_UI[useRouter().language];
  return (
    <span role="img" aria-label={t.starsAria.replace('{n}', String(count))} className="inline-flex align-middle">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={`h-4 w-4 ${n <= count ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`} />
      ))}
    </span>
  );
}
function Done({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-[15px]" role="status">
      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
      <div>
        <p className="font-semibold text-emerald-800">{title}</p>
        <p className="text-slate-700">{children}</p>
      </div>
    </div>
  );
}
function Avatar({ name, dark }: { name: string; dark?: boolean }) {
  return (
    <span aria-hidden="true" className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[15px] font-bold text-white ${dark ? 'bg-[#11223E]' : 'bg-indigo-600'}`}>
      {name[0]}
    </span>
  );
}
function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-3 text-center text-[19px] font-bold text-[#11223E]">{title}</h3>
      <div className="mx-auto max-w-[392px] rounded-[44px] bg-[#0B1526] p-[10px] shadow-xl">
        <div className="flex flex-col overflow-hidden rounded-[34px] bg-slate-50 font-['Inter',var(--font-sans)] text-[15px] leading-normal text-slate-800 md:min-h-[690px]">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Visuel tiré d’un avis 5 étoiles, aux couleurs du commerce. */
function ReviewVisual({ job, review, t }: { job: Job; review: Review; t: DemoUi }) {
  return (
    <div className="flex aspect-square w-full flex-col justify-between bg-[#FBF1EA] p-6">
      <p className="flex items-center gap-2.5"><Avatar name={job.shop} dark /><strong className="font-semibold text-slate-900">{job.shop}</strong></p>
      <div>
        <Stars count={5} />
        <p className="mt-2 font-display text-[25px] font-bold leading-tight text-slate-900">{t.open}{review.quote}{t.close}</p>
        <p className="mt-2 text-slate-700">{review.name.split(' ')[0]}, {t.reviewOn}</p>
      </div>
    </div>
  );
}

/** `reviewsOnly` : version courte pour la page des avis Google. Le visiteur choisit un avis, positif ou mitigé. */
export function TryDemo({ onTry, reviewsOnly = false }: { onTry?: () => void; reviewsOnly?: boolean }) {
  const [job, setJob] = useState<JobId>('coiffeur');
  const [scene, setScene] = useState<SceneId>('avis');
  const [steps, setSteps] = useState<Record<string, number>>({});
  /** Textes modifiés par le visiteur, par champ. */
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<Record<string, number>>({});
  /** Avis affiché dans l’appli, puis avis déjà publiés. */
  const [current, setCurrent] = useState<Record<string, number>>({});
  const [published, setPublished] = useState<Record<string, boolean>>({});
  /** Avis 5 étoiles : 1 = visuel proposé, 2 = publié sur les réseaux. */
  const [shared, setShared] = useState<Record<string, number>>({});
  const [holiday, setHoliday] = useState<Record<string, string>>({});
  const clientRef = useRef<HTMLDivElement>(null);
  const tracked = useRef(false);

  const { language } = useRouter();
  const t = DEMO_UI[language];
  const d = DEMO_JOBS[language][job];
  const step = steps[job + scene] ?? 0;
  const isDone = (id: SceneId) => (steps[job + id] ?? 0) >= SCENES.find((s) => s.id === id)!.end;
  const index = current[job] ?? (reviewsOnly ? 1 : 0);
  const review = d.reviews[index];
  const share = shared[job] ?? 0;
  const showPost = scene === 'avis' && index === 1 && share === 2;
  const replyOf = (i: number) => edits[`${job}r${i}`] ?? d.reviews[i].replies[picked[job + i] ?? 0];
  const answer = edits[`${job}a`] ?? d.answer;
  const waiting = d.reviews.filter((_, i) => !published[job + i]).length;
  const badge: Partial<Record<SceneId, number>> = { avis: waiting, appel: isDone('appel') ? 0 : 1 };

  const reveal = () => {
    // Sur téléphone, l’écran du client est plus bas : on l’amène sous les yeux.
    if (window.matchMedia?.('(max-width: 767px)').matches) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => clientRef.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }), 60);
    }
  };
  const next = (showClient = false) => {
    setSteps((all) => ({ ...all, [job + scene]: (all[job + scene] ?? 0) + 1 }));
    if (!tracked.current) {
      tracked.current = true;
      onTry?.();
    }
    if (showClient) reveal();
  };
  const restart = () => {
    setSteps((all) => ({ ...all, [job + scene]: 0 }));
    if (scene === 'avis') {
      if (!reviewsOnly) setCurrent((all) => ({ ...all, [job]: 0 }));
      setShared((all) => ({ ...all, [job]: 0 }));
      setPublished((all) => ({ ...all, [`${job}0`]: false, [`${job}1`]: false }));
    }
    setEdits({});
  };

  return (
    <div className="space-y-6">
      <div role="group" aria-label={t.trade} className="flex flex-wrap items-center gap-2.5">
        <span className="mr-1 font-semibold">{t.youAre}</span>
        {(Object.keys(DEMO_JOBS[language]) as JobId[]).map((id) => (
          <button key={id} type="button" aria-pressed={job === id} onClick={() => setJob(id)}
            className={`min-h-[46px] rounded-xl border-2 px-4 font-semibold cursor-pointer ${FOCUS} ${job === id ? 'border-[#11223E] bg-[#11223E] text-white' : 'border-[#94A3B8] bg-white text-[#11223E] hover:border-[#1D4ED8]'}`}>
            {DEMO_JOBS[language][id].label}
          </button>
        ))}
      </div>

      {reviewsOnly ? (
        <div role="group" aria-label={t.pickReview} className="grid gap-2 rounded-2xl bg-white p-2 shadow-sm sm:grid-cols-2">
          {[1, 0].map((i) => (
            <button key={i} type="button" aria-pressed={index === i} onClick={() => setCurrent((all) => ({ ...all, [job]: i }))}
              className={`min-h-[60px] rounded-xl px-3 py-2 text-base font-semibold cursor-pointer ${FOCUS} ${index === i ? 'bg-[#DBE7FF] text-[#173A9C]' : 'text-[#11223E] hover:bg-slate-50'}`}>
              {i === 1 ? t.happy : t.mixed}, {d.reviews[i].stars} {t.starsWord}
            </button>
          ))}
        </div>
      ) : (
        <div role="group" aria-label={t.situation} className="grid grid-cols-2 gap-2 rounded-2xl bg-white p-2 shadow-sm lg:grid-cols-5">
          {SCENES.map((s) => (
            <button key={s.id} type="button" aria-pressed={scene === s.id} onClick={() => setScene(s.id)}
              className={`min-h-[60px] rounded-xl px-2 py-2 text-base font-semibold leading-tight cursor-pointer last:col-span-2 lg:last:col-span-1 ${FOCUS} ${scene === s.id ? 'bg-[#DBE7FF] text-[#173A9C]' : 'text-[#11223E] hover:bg-slate-50'}`}>
              {t.scenes[s.id]}
              {isDone(s.id) && <span className="block text-sm text-[#047857]">{t.doneTag}</span>}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-14">
        <Frame title={t.phoneTitle}>
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
            <img src="/assets/komero-logo-header.png" alt="Komero" className="h-8 w-auto" />
            <span className="truncate rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-[13px] font-semibold text-indigo-700">{d.shop}</span>
          </div>

          <div className="flex flex-1 flex-col gap-3 p-3">
            {scene === 'avis' && (
              <>
                <div className="flex items-center gap-2 px-1 pt-1">
                  <p className={TITLE}>{t.reviewsTitle}</p>
                  {waiting > 0 && <span className="rounded-lg border border-amber-300 bg-amber-50 px-2 text-[13px] font-semibold text-amber-800">{waiting} {t.pending}</span>}
                </div>
                <div className={CARD}>
                  <p className="flex flex-wrap items-center gap-x-2">
                    <strong className="text-base text-slate-900">{review.name}</strong>
                    <span className="inline-flex items-center gap-1 font-semibold"><Star aria-hidden="true" className="h-4 w-4 fill-amber-400 text-amber-400" />{review.stars}/5</span>
                    <span className={SMALL}>{review.when}</span>
                  </p>
                  <p className="mt-2">{t.open}{review.text}{t.close}</p>
                  {!published[job + index] && (
                    <div className="mt-3 border-t border-slate-200 pt-3">
                      <div className="flex items-start justify-between gap-2">
                        <label htmlFor="demo-reply" className="text-[13px] font-semibold text-slate-700">{t.replyLabel}</label>
                        <button type="button" className={`min-h-[36px] shrink-0 rounded-xl px-2 text-[13px] font-semibold text-indigo-700 cursor-pointer hover:bg-indigo-50 ${FOCUS}`}
                          onClick={() => {
                            setEdits((all) => { const copy = { ...all }; delete copy[`${job}r${index}`]; return copy; });
                            setPicked((all) => ({ ...all, [job + index]: 1 - (all[job + index] ?? 0) }));
                          }}>
                          {t.regenerate}
                        </button>
                      </div>
                      <textarea id="demo-reply" rows={7} className={AREA} value={replyOf(index)}
                        onChange={(e) => { const v = e.target.value; setEdits((all) => ({ ...all, [`${job}r${index}`]: v })); }} />
                      <button type="button" className={`${GREEN} mt-2`}
                        onClick={() => { setPublished((all) => ({ ...all, [job + index]: true })); next(true); }}>
                        <Send aria-hidden="true" className="h-4 w-4" /> {t.publish}
                      </button>
                    </div>
                  )}
                </div>
                {published[job + index] && <Done title={t.replyDone}>{t.replyDoneText}</Done>}
                {published[job + index] && index === 0 && !reviewsOnly && (
                  <button type="button" className={INDIGO} onClick={() => setCurrent((all) => ({ ...all, [job]: 1 }))}>{t.nextReview}</button>
                )}
                {published[job + index] && index === 0 && reviewsOnly && (
                  <p className="px-1 text-slate-700">{t.noPost}</p>
                )}
                {published[job + index] && index === 1 && share < 2 && (
                  <div className={CARD}>
                    <p className="text-base font-semibold text-slate-900">{t.showIt}</p>
                    {share === 0 ? (
                      <>
                        <p>{t.showItText}</p>
                        <button type="button" className={`${INDIGO} mt-3`} onClick={() => setShared((all) => ({ ...all, [job]: 1 }))}><Sparkles aria-hidden="true" className="h-4 w-4" /> {t.prepare}</button>
                      </>
                    ) : (
                      <>
                        <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200"><ReviewVisual job={d} review={review} t={t} /></div>
                        <button type="button" className={`${GREEN} mt-3`} onClick={() => { setShared((all) => ({ ...all, [job]: 2 })); reveal(); }}><Send aria-hidden="true" className="h-4 w-4" /> {t.publish}</button>
                      </>
                    )}
                  </div>
                )}
                {showPost && <Done title={t.postDone}>{t.postDoneText}</Done>}
              </>
            )}

            {scene === 'appel' && (
              <>
                <p className={`${TITLE} px-1 pt-1`}>{t.messages}</p>
                {step === 0 && (
                  <>
                    <div className={`${CARD} text-center`}>
                      <PhoneMissed aria-hidden="true" className="mx-auto mb-2 h-8 w-8 text-amber-700" />
                      <p className="text-base font-semibold text-slate-900">{t.rings}</p>
                      <p>{t.ringsText}</p>
                    </div>
                    <button type="button" className={AMBER} onClick={() => next(true)}>{t.letRing}</button>
                  </>
                )}
                {step > 0 && (
                  <div className={CARD}>
                    <p className="flex items-center gap-2 font-semibold text-slate-900"><PhoneMissed aria-hidden="true" className="h-4 w-4 text-amber-700" /> {t.missed}</p>
                    <p className="font-semibold text-emerald-700">{t.smsSent}</p>
                    <p className={SMALL}>{t.premium}</p>
                  </div>
                )}
                {step === 1 && <button type="button" className={INDIGO} onClick={() => next()}>{t.seeAnswer}</button>}
                {step > 1 && (
                  <div className={CARD}>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                      <p className="text-[13px] font-semibold text-slate-600">{t.received}</p>
                      <p>{d.ask}</p>
                    </div>
                    {step === 2 && (
                      <>
                        <label htmlFor="demo-answer" className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-slate-700"><Sparkles aria-hidden="true" className="h-4 w-4 text-indigo-600" /> {t.draft}</label>
                        <textarea id="demo-answer" rows={4} className={AREA} value={answer}
                          onChange={(e) => { const v = e.target.value; setEdits((all) => ({ ...all, [`${job}a`]: v })); }} />
                        <button type="button" className={`${INDIGO} mt-2`} onClick={() => next(true)}>{t.sendSms}</button>
                      </>
                    )}
                  </div>
                )}
                {step > 2 && <Done title={t.answerDone}>{t.answerDoneText}</Done>}
              </>
            )}

            {scene === 'ferie' && (
              <>
                <p className={`${TITLE} px-1 pt-1`}>{t.today}</p>
                {step === 0 ? (
                  <div className="rounded-3xl border border-amber-300 bg-amber-50 p-4">
                    <p className="flex items-center gap-2 text-[13px] font-semibold text-amber-800"><TriangleAlert aria-hidden="true" className="h-4 w-4" /> {t.profile}</p>
                    <p className="mt-1 text-base font-semibold text-slate-900">{t.holidayNear}</p>
                    <p>{t.holidayAsk.replace('{h}', d.usual)}</p>
                    <div className="mt-3 grid gap-2">
                      {[t.closed, d.morning].map((hours) => (
                        <button key={hours} type="button" className={hours === t.closed ? AMBER : OUTLINE}
                          onClick={() => { setHoliday((all) => ({ ...all, [job]: hours })); next(true); }}>
                          {hours === t.closed ? t.iClose : t.iOpen.replace('{h}', hours)}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Done title={t.profileDone}>{t.profileDoneText}</Done>
                )}
              </>
            )}

            {scene === 'photo' && (
              <>
                <p className={`${TITLE} px-1 pt-1`}>{t.posts}</p>
                <div className={CARD}>
                  <img src={d.photo} alt={d.photoAlt} width={720} height={720} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                  {step === 0 && <button type="button" className={`${INDIGO} mt-3`} onClick={() => next()}><Sparkles aria-hidden="true" className="h-4 w-4" /> {t.writeCaption}</button>}
                  {step > 0 && (
                    <>
                      <p className="mt-3 text-[13px] font-semibold text-slate-700">{t.captionLabel}</p>
                      <p>{d.post}</p>
                      <p className="text-indigo-700">{d.tags}</p>
                    </>
                  )}
                  {step === 1 && <button type="button" className={`${GREEN} mt-3`} onClick={() => next(true)}><Send aria-hidden="true" className="h-4 w-4" /> {t.publish}</button>}
                </div>
                {step > 1 && <Done title={t.postDone}>{t.postDoneText}</Done>}
              </>
            )}

            {scene === 'offre' && (
              <>
                <p className={`${TITLE} px-1 pt-1`}>{t.promo}</p>
                <div className={CARD}>
                  <p className="text-[13px] font-semibold text-slate-700">{t.promoLabel}</p>
                  <p className="mt-2 rounded-2xl border border-slate-200 bg-slate-50 p-3">{d.offer}</p>
                  <p className={`${SMALL} mt-1`}>{t.chars.replace('{n}', String(d.offer.length))} {t.premium}.</p>
                  {step === 0 && <button type="button" className={`${INDIGO} mt-3`} onClick={() => next(true)}>{t.send}</button>}
                </div>
                {step > 0 && <Done title={t.promoDone}>{t.promoDoneText}</Done>}
              </>
            )}

            {isDone(scene) && (scene !== 'avis' || showPost || (reviewsOnly && index === 0 && published[job + index])) && (
              <button type="button" className={OUTLINE} onClick={restart}>{t.again}</button>
            )}
          </div>

          <div role="group" aria-label={t.tabs} className="grid grid-cols-6 border-t border-slate-200 bg-white px-1 py-1.5">
            {NAV.map(({ icon: Icon, scene: target }, n) => {
              const label = t.nav[n];
              const active = target === scene;
              const body = (
                <>
                  <span className="relative">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                    {target && (badge[target] ?? 0) > 0 && (
                      <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-700 px-1 text-[11px] font-bold leading-none text-white">{badge[target]}</span>
                    )}
                  </span>
                  {label}
                </>
              );
              const look = 'flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-medium';
              return target && !reviewsOnly ? (
                <button key={label} type="button" aria-pressed={active} onClick={() => setScene(target)} className={`${look} cursor-pointer ${FOCUS} ${active ? 'font-semibold text-indigo-700' : 'text-slate-600'}`}>{body}</button>
              ) : (
                <span key={label} className={`${look} ${active ? 'font-semibold text-indigo-700' : 'text-slate-500'}`}>{body}</span>
              );
            })}
          </div>
        </Frame>

        <div ref={clientRef} className="min-w-0 scroll-mt-20">
          <Frame title={t.clientTitle}>
            {showPost && (
              <div className="flex-1 bg-white">
                <p className="flex items-center gap-2.5 p-3"><Avatar name={d.shop} dark /><strong className="font-semibold text-slate-900">{d.handle}</strong></p>
                <ReviewVisual job={d} review={review} t={t} />
                <div className="space-y-1.5 p-3">
                  <p aria-hidden="true" className="flex gap-4 text-slate-800"><Heart className="h-6 w-6" /><MessageCircle className="h-6 w-6" /><Send className="h-6 w-6" /></p>
                  <p><strong className="font-semibold">{d.handle}</strong> {t.thanks.replace('{n}', review.name.split(' ')[0])}</p>
                </div>
              </div>
            )}
            {scene === 'avis' && !showPost && (
              <div className="flex-1 bg-white p-4">
                <p className="text-xl font-semibold text-slate-900">{d.shop}</p>
                <p className="flex items-center gap-1.5">{d.note} <Stars count={4} /> <span className={SMALL}>{d.total} {t.reviewsWord}</span></p>
                <div className="mt-3 divide-y divide-slate-200 border-t border-slate-200">
                  {d.reviews.map((r, i) => (
                    <div key={r.name} className="py-4">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={r.name} />
                        <p className="leading-tight"><strong className="font-semibold text-slate-900">{r.name}</strong><span className={`block ${SMALL}`}>{r.count}</span></p>
                      </div>
                      <p className="mt-1.5 flex items-center gap-2"><Stars count={r.stars} /><span className={SMALL}>{r.when}</span></p>
                      <p className="mt-1">{r.text}</p>
                      {published[job + i] && (
                        <div className="mt-2.5 rounded-2xl bg-slate-100 p-3">
                          <p className="font-semibold text-slate-900">{t.ownerReply} <span className={`font-normal ${SMALL}`}>{t.now}</span></p>
                          <p className="[overflow-wrap:anywhere]">{replyOf(i)}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {scene === 'appel' && (
              <div className="flex flex-1 flex-col gap-3 bg-white p-4">
                <p className="border-b border-slate-200 pb-3 text-center font-semibold text-slate-900">{d.shop}</p>
                {step === 0 ? (
                  <p className="m-auto p-6 text-center text-slate-600">{t.calling}</p>
                ) : (
                  <>
                    <p className={`text-center ${SMALL}`}>{t.noAnswer}</p>
                    <p className={`${BUBBLE} self-start rounded-bl-md bg-slate-200`}>{d.sms}</p>
                    {step > 1 && <p className={`${BUBBLE} self-end rounded-br-md bg-[#1D4ED8] text-white`}>{d.ask}</p>}
                    {step > 2 && <p className={`${BUBBLE} self-start rounded-bl-md bg-slate-200`}>{answer}</p>}
                  </>
                )}
              </div>
            )}

            {scene === 'ferie' && (
              <div className="flex-1 bg-white p-4">
                <p className="text-xl font-semibold text-slate-900">{d.shop}</p>
                <p className="flex items-center gap-1.5">{d.note} <Stars count={4} /> <span className={SMALL}>{d.total} {t.reviewsWord}</span></p>
                <p className="mt-4 flex items-center gap-2 font-semibold text-slate-900"><CalendarDays aria-hidden="true" className="h-5 w-5 text-slate-600" /> {t.hours}</p>
                <dl className="mt-1 divide-y divide-slate-200">
                  {t.days.map((day, n) => {
                    const special = n === 1;
                    const value = special && step > 0 ? holiday[job] : d.usual;
                    return (
                      <div key={day} className={`flex justify-between gap-3 py-2.5 ${special ? 'font-semibold text-slate-900' : ''}`}>
                        <dt>{day}</dt>
                        <dd className={`whitespace-nowrap ${special && step > 0 ? 'text-emerald-700' : ''}`}>{value}</dd>
                      </div>
                    );
                  })}
                </dl>
                <p className="mt-3 rounded-2xl bg-slate-100 p-3">{step > 0 ? t.hoursOk : t.hoursKo}</p>
              </div>
            )}

            {scene === 'photo' && (
              <div className="flex-1 bg-white">
                <p className="flex items-center gap-2.5 p-3"><Avatar name={d.shop} dark /><strong className="font-semibold text-slate-900">{d.handle}</strong></p>
                {step > 1 ? (
                  <>
                    <img src={d.photo} alt={d.photoAlt} width={720} height={720} className="aspect-square w-full object-cover" />
                    <div className="space-y-1.5 p-3">
                      <p aria-hidden="true" className="flex gap-4 text-slate-800"><Heart className="h-6 w-6" /><MessageCircle className="h-6 w-6" /><Send className="h-6 w-6" /></p>
                      <p><strong className="font-semibold">{d.handle}</strong> {d.post}</p>
                      <p className="text-[#1D4ED8]">{d.tags}</p>
                    </div>
                  </>
                ) : (
                  <p className="p-10 text-center text-slate-600">{t.lastPost}</p>
                )}
              </div>
            )}

            {scene === 'offre' && (
              <div className="flex flex-1 flex-col gap-3 bg-white p-4">
                <p className="border-b border-slate-200 pb-3 text-center font-semibold text-slate-900">{d.shop}</p>
                {step > 0 ? <p className={`${BUBBLE} self-start rounded-bl-md bg-slate-200`}>{d.offer}</p> : <p className="m-auto p-6 text-center text-slate-600">{t.noMessage}</p>}
              </div>
            )}
          </Frame>
        </div>
      </div>

      <p className="text-center text-[15px] text-[#475569]">{t.disclaimer}</p>
    </div>
  );
}
