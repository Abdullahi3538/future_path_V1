import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { THEME } from '../constants/theme';
import { faculties, FILTER_TAGS } from '../data/faculties';
import { useLang } from '../context/LanguageContext';

const VALID_TAGS = new Set(FILTER_TAGS);

export default function Browse({ onViewFaculty }) {
  const { t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();

  const tagParam = searchParams.get('tag') || 'All';
  const activeTag = VALID_TAGS.has(tagParam) ? tagParam : 'All';
  const search = searchParams.get('q') || '';

  const setActiveTag = (tag) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (tag === 'All') next.delete('tag');
        else next.set('tag', tag);
        return next;
      },
      { replace: true },
    );
  };

  const setSearch = (value) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set('q', value);
        else next.delete('q');
        return next;
      },
      { replace: true },
    );
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filtered = useMemo(
    () =>
      faculties.filter((f) => {
        const tagOk = activeTag === 'All' || f.tag === activeTag;
        const q = search.toLowerCase();
        const searchOk =
          !q ||
          f.name.toLowerCase().includes(q) ||
          f.short.toLowerCase().includes(q) ||
          f.desc.toLowerCase().includes(q) ||
          f.programs.some((p) => p.toLowerCase().includes(q)) ||
          f.careers.some((c) => c.toLowerCase().includes(q));
        return tagOk && searchOk;
      }),
    [activeTag, search],
  );

  const filterLabels = { All: t.all, STEM: 'STEM', Health: 'Health', Business: 'Business', Social: 'Social' };

  return (
    <div className="animate-fade-in-up mx-auto max-w-4xl px-6 py-10">
      <header className="mb-7">
        <p className="mb-1.5 text-[11px] uppercase tracking-[0.2em] text-brand-gold">{THEME.universityShort}</p>
        <h1 className="mb-2 font-serif text-3xl font-bold text-brand-blue">{t.browsePage}</h1>
        <p className="text-[15px] text-neutral-600">{t.browseSub}</p>
      </header>

      <div className="relative mb-5">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-neutral-400">
          🔍
        </span>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.searchPlaceholder}
          className={`w-full rounded-[10px] border-[1.5px] py-3 pl-11 pr-24 font-serif text-sm text-neutral-800 shadow-sm outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 ${
            search ? 'border-brand-blue' : 'border-brand-border'
          }`}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#f0ece3] px-2.5 py-1 text-xs text-neutral-600 transition hover:bg-brand-gold/30 hover:text-brand-blue"
          >
            {t.clearSearch}
          </button>
        )}
      </div>

      <div className="mb-7 flex flex-wrap gap-2">
        {FILTER_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            className={`rounded-full px-[18px] py-2 text-[13px] font-serif transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:scale-[0.98] ${
              activeTag === tag
                ? 'bg-brand-blue font-semibold text-white shadow-md'
                : 'border border-brand-border bg-white font-normal text-neutral-600 hover:border-brand-gold/50 hover:bg-brand-cream'
            }`}
          >
            {filterLabels[tag] || tag}
          </button>
        ))}
      </div>

      {search && (
        <div className="mb-4 text-[13px] text-neutral-500" aria-live="polite">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''} for &quot;<strong>{search}</strong>&quot;
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-16 text-center text-neutral-400">
          <div className="mb-3 text-4xl">🔍</div>
          <p className="mb-4 text-base">{t.noResults}</p>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-lg bg-brand-blue px-5 py-2.5 font-serif text-[13px] text-white transition hover:bg-brand-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            {t.clearSearch}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
          {filtered.map((f) => (
            <FacultyCard key={f.id} faculty={f} t={t} onClick={() => onViewFaculty(f)} search={search} />
          ))}
        </div>
      )}
    </div>
  );
}

function highlight(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded-sm bg-amber-100 px-0.5">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

function FacultyCard({ faculty: f, t, onClick, search }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full rounded-xl border border-brand-border border-t-4 bg-white p-6 text-left shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:translate-y-0"
      style={{ borderTopColor: f.accent }}
    >
      <div className="mb-3 flex items-start justify-between">
        <span className="text-[32px] transition group-hover:scale-105">{f.icon}</span>
        <span className="rounded-full bg-[#f0ece3] px-2.5 py-0.5 text-[11px] text-neutral-500">{f.duration}</span>
      </div>
      <div className="mb-2 font-serif text-base font-bold leading-snug text-brand-blue">{highlight(f.name, search)}</div>
      <p className="mb-4 text-[13px] leading-relaxed text-neutral-600">{f.desc}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold" style={{ color: f.accent }}>
          {f.programs.length} {t.programs}
        </span>
        <span className="text-xs font-semibold text-brand-gold transition group-hover:underline">{t.viewDetails}</span>
      </div>
    </button>
  );
}
