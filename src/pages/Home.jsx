import { THEME } from '../constants/theme';
import { faculties } from '../data/faculties';
import { useLang } from '../context/LanguageContext';

export default function Home({ navigate, onViewFaculty }) {
  const { t } = useLang();
  return (
    <div className="animate-fade-in-up">
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue to-brand-blue-dark px-6 pb-20 pt-[4.5rem] text-center">
        <div
          className="pointer-events-none absolute inset-0 opacity-100"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(200,168,75,0.12) 0%, transparent 55%),
              radial-gradient(circle at 80% 20%, rgba(200,168,75,0.08) 0%, transparent 50%)`,
          }}
        />
        <div className="relative mx-auto max-w-3xl">
          <span className="mb-5 inline-block rounded-full border border-brand-gold/40 bg-brand-gold/15 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-brand-gold">
            {THEME.universityName}
          </span>
          <h1 className="mb-4 font-serif text-[clamp(1.75rem,5vw,2.75rem)] font-bold leading-tight text-white">
            {t.heroTitle}{' '}
            <span className="text-brand-gold">{t.heroHighlight}</span>
          </h1>
          <p className="mx-auto mb-9 max-w-xl text-[17px] italic leading-relaxed text-white/70">
            {t.heroSub}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('quiz')}
              className="rounded-lg border border-transparent bg-brand-gold px-8 py-3.5 font-serif text-[15px] font-bold text-brand-blue shadow-glow transition hover:-translate-y-0.5 hover:shadow-glow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-blue active:translate-y-0"
            >
              {t.startQuiz}
            </button>
            <button
              type="button"
              onClick={() => navigate('discover')}
              className="rounded-lg border border-brand-gold/50 bg-white/10 px-7 py-3.5 font-serif text-[15px] font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/15 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:translate-y-0"
            >
              {t.discoverNav} ✦
            </button>
            <button
              type="button"
              onClick={() => navigate('browse')}
              className="rounded-lg border border-white/30 bg-transparent px-8 py-3.5 font-serif text-[15px] text-white transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 active:translate-y-0"
            >
              {t.browseFaculties}
            </button>
          </div>
        </div>
      </section>

      <section className="border-b border-brand-border bg-white px-6 py-8">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {[['4,800+', t.studentsEnrolled], ['6', t.justFaculties], ['8', t.quizQuestions], ['2011', t.estMogadishu]].map(
            ([n, l], i) => (
              <div
                key={i}
                className={`text-center ${i < 3 ? 'sm:border-r sm:border-brand-border sm:pr-4' : ''}`}
              >
                <div className="text-[26px] font-bold text-brand-blue">{n}</div>
                <div className="mt-1 text-xs text-neutral-500">{l}</div>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="mb-10 text-center">
          <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-brand-gold">{t.howItWorks}</p>
          <h2 className="font-serif text-3xl font-bold text-brand-blue">{t.threeSteps}</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { n: '01', title: t.step1Title, desc: t.step1Desc },
            { n: '02', title: t.step2Title, desc: t.step2Desc },
            { n: '03', title: t.step3Title, desc: t.step3Desc },
          ].map((s, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl border border-brand-border bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-lg"
            >
              <span className="pointer-events-none absolute right-5 top-3 font-serif text-5xl font-bold italic text-[#f0ece3] transition group-hover:text-[#e8e4dc]">
                {s.n}
              </span>
              <div className="mb-4 h-0.5 w-8 rounded-full bg-brand-gold transition group-hover:w-10" />
              <h3 className="mb-2 font-serif text-base font-bold text-brand-blue">{s.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-blue px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <div className="mb-9 text-center">
            <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-brand-gold">{t.academicPrograms}</p>
            <h2 className="font-serif text-3xl font-bold text-white">{t.sixFaculties}</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {faculties.map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => onViewFaculty(f)}
                className="group rounded-xl border border-white/12 bg-white/[0.07] p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-brand-gold/40 hover:bg-brand-gold/15 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:translate-y-0"
              >
                <div className="mb-2 text-[26px] transition group-hover:scale-110">{f.icon}</div>
                <div className="mb-1 text-sm font-semibold text-white">{f.short}</div>
                <div className="text-xs text-white/45">{f.duration}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-[3px] border-brand-gold bg-[#fff8ed] px-6 py-14 text-center">
        <h2 className="mb-3 font-serif text-[26px] font-bold text-brand-blue">{t.readyTitle}</h2>
        <p className="mb-8 text-[15px] text-neutral-600">{t.readySub}</p>
        <button
          type="button"
          onClick={() => navigate('quiz')}
          className="rounded-lg bg-brand-blue px-10 py-3.5 font-serif text-[15px] font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-brand-blue-dark hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:translate-y-0"
        >
          {t.takeFreeQuiz}
        </button>
      </section>
    </div>
  );
}
