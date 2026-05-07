import { useMemo, useState } from 'react';
import { faculties } from '../data/faculties';
import { useLang } from '../context/LanguageContext';

const DIM_KEYS = ['tech', 'math', 'science', 'business', 'social', 'arts'];

const DIM_ICONS = {
  tech: '💻',
  math: '🧠',
  science: '🧪',
  business: '💼',
  social: '🌍',
  arts: '🎨',
};

const INITIAL_WEIGHTS = Object.fromEntries(DIM_KEYS.map(k => [k, 2]));

function rankFaculties(weights) {
  return faculties
    .map(f => {
      let s = 0;
      for (const k of DIM_KEYS) s += (f.scores[k] || 0) * (weights[k] || 0);
      return { f, s };
    })
    .sort((a, b) => b.s - a.s);
}

export default function Discover({ navigate, onViewFaculty }) {
  const { t } = useLang();
  const [weights, setWeights] = useState({ ...INITIAL_WEIGHTS });
  const [compareA, setCompareA] = useState('');
  const [compareB, setCompareB] = useState('');

  const ranked = useMemo(() => rankFaculties(weights), [weights]);
  const topThree = ranked.slice(0, 3);
  const maxTop = Math.max(topThree[0]?.s || 0, 1);
  const hasSignal = topThree[0]?.s > 0;

  const fa = faculties.find(x => x.id === compareA);
  const fb = faculties.find(x => x.id === compareB);

  const setDim = (key, v) => {
    const n = Math.min(5, Math.max(0, Number(v)));
    setWeights(w => ({ ...w, [key]: n }));
  };

  const shuffle = () => {
    setWeights(Object.fromEntries(DIM_KEYS.map(k => [k, Math.floor(Math.random() * 6)])));
  };

  const reset = () => setWeights({ ...INITIAL_WEIGHTS });

  const dimLabel = k => t[`dim_${k}`] || k;

  return (
    <div className="min-h-full animate-fade-in-up">
      <header className="relative overflow-hidden bg-gradient-to-br from-[#001a35] via-brand-blue to-[#0a2347] px-6 pb-16 pt-14 text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 20% 20%, rgba(200, 168, 75, 0.18), transparent 30%),
              radial-gradient(circle at 80% 15%, rgba(255, 255, 255, 0.12), transparent 25%),
              linear-gradient(180deg, transparent 35%, rgba(0,0,0,0.12) 100%)`,
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-10">
            <div className="space-y-6">
              <span className="inline-flex rounded-full border border-brand-gold/45 bg-brand-gold/10 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-brand-gold">
                {t.discoverBadge}
              </span>
              <div className="space-y-4">
                <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight text-white">
                  {t.discoverHeroTitle}{' '}
                  <span className="text-brand-gold">{t.discoverHeroHighlight}</span>
                </h1>
                <p className="max-w-3xl text-lg leading-relaxed text-white/80">
                  {t.discoverHeroSub}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('quiz')}
                  className="rounded-2xl bg-brand-gold px-7 py-3 text-sm font-semibold text-brand-blue transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(200,168,75,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  {t.discoverOpenQuiz}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('browse')}
                  className="rounded-2xl border border-white/25 bg-white/10 px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  {t.discoverOpenBrowse}
                </button>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/15 bg-white/5 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl">
              <div className="mb-5 text-sm uppercase tracking-[0.25em] text-white/70">Live match preview</div>
              <div className="grid gap-3">
                <div className="rounded-[18px] bg-white/10 p-4 text-white transition hover:bg-white/15">
                  <div className="mb-2 text-[13px] uppercase tracking-[0.24em] text-white/60">Best faculty</div>
                  <div className="text-[22px] font-semibold">{topThree[0]?.f.short || 'JUST Faculty'} · {topThree[0]?.f.tag}</div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[18px] bg-white/10 p-4 text-white transition hover:bg-white/15">
                    <div className="text-[13px] uppercase tracking-[0.22em] text-white/60">Top pick score</div>
                    <div className="mt-2 text-[20px] font-semibold">{Math.round((topThree[0]?.s || 0) * 1.2)}</div>
                  </div>
                  <div className="rounded-[18px] bg-white/10 p-4 text-white transition hover:bg-white/15">
                    <div className="text-[13px] uppercase tracking-[0.22em] text-white/60">Slider balance</div>
                    <div className="mt-2 text-[20px] font-semibold">{Object.values(weights).reduce((sum, n) => sum + n, 0)}/30</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-[1] mx-auto -mt-10 max-w-7xl px-6 pb-16">
        <section className="mb-6 rounded-[28px] border border-brand-border bg-[#f9f7f2] p-8 shadow-[0_24px_80px_rgba(0,34,68,0.12)] backdrop-blur-md transition hover:shadow-[0_28px_90px_rgba(0,34,68,0.16)]">
          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              <div className="inline-flex rounded-full bg-brand-gold/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-brand-gold">
                {t.discoverSlidersTitle}
              </div>
              <h2 className="font-serif text-3xl font-bold text-brand-blue">What pulls you in?</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-neutral-600">
                Slide each dimension to reflect the areas that excite you most. The rankings update instantly so you can explore your future match in real time.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {DIM_KEYS.map(key => (
                <div key={key} className="rounded-[20px] border border-brand-border bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-card-lg">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blue/5 text-lg">{DIM_ICONS[key]}</span>
                      <div>
                        <p className="text-sm font-semibold text-neutral-900">{dimLabel(key)}</p>
                        <p className="text-[13px] text-neutral-500">{weights[key]} / 5</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-brand-gold/10 px-3 py-1 text-[12px] font-semibold text-brand-blue">{weights[key]}</span>
                  </div>
                  <input
                    className="range-brand"
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={weights[key]}
                    onChange={e => setDim(key, e.target.value)}
                    aria-valuetext={`${weights[key]} of 5`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={shuffle}
              className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-px hover:bg-[#004488] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              ✨ {t.discoverShuffle}
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-full border border-brand-border bg-white px-5 py-2.5 text-sm font-semibold text-brand-blue transition hover:border-brand-gold hover:bg-[#fffdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              {t.discoverReset}
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <section className="rounded-[28px] border border-brand-border bg-white p-7 shadow-card transition hover:shadow-card-lg">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-bold text-brand-blue">{t.discoverLiveTitle}</h3>
                <p className="mt-2 text-sm text-neutral-600">{t.discoverLiveSub}</p>
              </div>
              <div className="rounded-full bg-brand-cream px-4 py-2 text-sm font-semibold text-brand-blue shadow-sm">
                {(hasSignal ? 'Live' : 'Idle')}
              </div>
            </div>

            {!hasSignal ? (
              <div className="rounded-[22px] border border-dashed border-neutral-300 bg-[#f8f6f1] p-10 text-center text-neutral-500">
                {t.discoverEmptyRank}
              </div>
            ) : (
              <div className="space-y-4">
                {topThree.map(({ f, s }, i) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onViewFaculty(f)}
                    className="group w-full rounded-[22px] border border-[#e8e4dc] bg-[#fbf8f2] p-5 text-left transition hover:-translate-y-0.5 hover:border-brand-gold hover:shadow-[0_18px_40px_rgba(0,34,68,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                  >
                    <div className="mb-3 flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl bg-brand-blue/5 text-2xl">{f.icon}</div>
                      <div className="min-w-0">
                        <div className="text-sm text-neutral-500">{i === 0 ? 'Top match' : i === 1 ? 'Second choice' : 'Third choice'}</div>
                        <div className="truncate text-lg font-semibold text-brand-blue">{f.name}</div>
                      </div>
                      <div className="ml-auto rounded-full bg-brand-gold/10 px-3 py-1 text-sm font-semibold text-brand-blue">{s}</div>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#e8e4dc]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-gold transition-[width] duration-300 ease-out"
                        style={{ width: `${(s / maxTop) * 100}%` }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-[28px] border border-brand-border bg-white p-7 shadow-card transition hover:shadow-card-lg">
            <div className="mb-6">
              <h3 className="font-serif text-2xl font-bold text-brand-blue">{t.discoverCompareTitle}</h3>
              <p className="mt-2 text-sm text-neutral-600">{t.discoverCompareSub}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-xs font-semibold text-neutral-600">
                <span>{t.discoverSelectA}</span>
                <select
                  value={compareA}
                  onChange={e => setCompareA(e.target.value)}
                  className="cursor-pointer rounded-[14px] border border-brand-border bg-[#faf8f4] px-3 py-3 text-sm text-neutral-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                >
                  <option value="">{t.discoverSelectPlaceholder}</option>
                  {faculties.map(f => (
                    <option key={f.id} value={f.id}>
                      {f.short}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-xs font-semibold text-neutral-600">
                <span>{t.discoverSelectB}</span>
                <select
                  value={compareB}
                  onChange={e => setCompareB(e.target.value)}
                  className="cursor-pointer rounded-[14px] border border-brand-border bg-[#faf8f4] px-3 py-3 text-sm text-neutral-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                >
                  <option value="">{t.discoverSelectPlaceholder}</option>
                  {faculties.map(f => (
                    <option key={f.id} value={f.id}>
                      {f.short}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {fa && fb && fa.id !== fb.id ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[fa, fb].map(f => (
                  <article
                    key={f.id}
                    className="rounded-[20px] border border-brand-border bg-[#faf8f4] p-5 transition hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(0,34,68,0.08)]"
                    style={{ borderColor: `${f.accent}55` }}
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-2xl shadow-sm">{f.icon}</div>
                      <div>
                        <h4 className="text-base font-semibold text-brand-blue">{f.name}</h4>
                        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">{f.tag}</p>
                      </div>
                    </div>
                    <dl className="grid gap-2 text-sm text-neutral-700">
                      <div>
                        <dt className="text-[11px] uppercase tracking-wide text-neutral-400">{t.duration}</dt>
                        <dd className="font-semibold">{f.duration}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wide text-neutral-400">{t.discoverPrograms}</dt>
                        <dd className="font-semibold">{f.programs.length}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wide text-neutral-400">{t.discoverCareers}</dt>
                        <dd className="font-semibold">{f.careers.length}</dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-600">{f.desc}</p>
                    <button
                      type="button"
                      onClick={() => onViewFaculty(f)}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-blue transition hover:text-brand-gold"
                    >
                      {t.discoverViewDetails}
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-[20px] border border-dashed border-neutral-300 bg-[#faf8f4] p-6 text-center text-sm text-neutral-500">
                {t.discoverCompareEmpty}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
