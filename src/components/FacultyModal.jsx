import { useEffect } from 'react';
import { THEME } from '../constants/theme';
import { useLang } from '../context/LanguageContext';

export default function FacultyModal({ faculty, onClose }) {
  const { t } = useLang();

  useEffect(() => {
    if (!faculty) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [faculty, onClose]);

  if (!faculty) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex animate-fade-in items-center justify-center bg-black/60 p-6 backdrop-blur-[2px]"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 transition-transform duration-300 animate-fade-in-up"
      >
        <div
          className="relative rounded-t-2xl px-7 pb-6 pt-8"
          style={{
            background: `linear-gradient(135deg, ${faculty.color}, ${faculty.accent})`,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-xl leading-none text-white transition hover:scale-105 hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-95"
          >
            ×
          </button>
          <div className="mb-2 text-[40px] leading-none">{faculty.icon}</div>
          <h2 className="mb-1 text-xl font-bold text-white">{faculty.name}</h2>
          <p className="text-[13px] text-white/70">
            {t.duration}: {faculty.duration} · {THEME.universityShort}
          </p>
        </div>
        <div className="px-7 py-6">
          <p className="mb-6 text-[15px] leading-relaxed text-neutral-600">{faculty.desc}</p>
          <Label>{t.programsOffered}</Label>
          <div className="mb-6 flex flex-col gap-1.5">
            {faculty.programs.map((p, i) => (
              <div
                key={i}
                className="rounded-md border border-brand-border border-l-4 bg-brand-cream py-2 pl-3.5 pr-3 text-[13px] text-neutral-700 transition hover:border-brand-gold/40"
                style={{ borderLeftColor: faculty.accent }}
              >
                {p}
              </div>
            ))}
          </div>
          <Label>
            {t.careerPaths} {faculty.short}
          </Label>
          <div className="mb-6 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {faculty.careers.map((c, i) => (
              <div
                key={i}
                className="rounded-md bg-brand-cream px-3 py-2 text-[13px] text-neutral-700 transition hover:bg-[#f0ece3]"
              >
                → {c}
              </div>
            ))}
          </div>
          <a
            href={faculty.link}
            target="_blank"
            rel="noreferrer"
            className="block rounded-lg bg-brand-blue py-3.5 text-center text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-brand-blue-dark hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:translate-y-0"
          >
            {t.visitFaculty}
          </a>
        </div>
      </div>
    </div>
  );
}

function Label({ children }) {
  return (
    <div className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
      {children}
    </div>
  );
}
