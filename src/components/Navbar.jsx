import { useState } from 'react';
import { THEME } from '../constants/theme';
import { useLang } from '../context/LanguageContext';

export default function Navbar({ page, navigate }) {
  const { lang, t, toggle } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { id: 'home',     label: t.home },
    { id: 'discover', label: t.discoverNav },
    { id: 'quiz',     label: t.takeQuiz },
    { id: 'browse',   label: t.faculties },
  ];

  const go = (id) => {
    navigate(id);
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-brand-blue shadow-[0_2px_12px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-shadow duration-300">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-3 px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={() => go('home')}
          className="group flex cursor-pointer items-center gap-3 rounded-lg py-1 text-left outline-none ring-brand-gold/55 transition hover:opacity-95 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-blue"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gold font-serif text-lg font-bold text-brand-blue shadow-md transition duration-200 group-hover:scale-105 group-active:scale-95">
            J
          </span>
          <span>
            <span className="block text-[15px] font-bold tracking-wide text-white transition group-hover:text-white">
              Future<span className="text-brand-gold">Path</span>
            </span>
            <span className="block text-[10px] uppercase tracking-wide text-white/50">
              {THEME.universityShort}
            </span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              className={`rounded-md px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-blue active:scale-[0.98] ${
                page === id
                  ? 'bg-brand-gold text-brand-blue shadow-md'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={toggle}
            title={lang === 'en' ? 'Switch to Somali' : 'Switch to English'}
            className="ml-2 flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-white transition hover:border-brand-gold/50 hover:bg-brand-gold hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:scale-[0.98]"
          >
            🌐 {lang === 'en' ? 'SO' : 'EN'}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggle}
            className="rounded-md border border-white/25 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-brand-gold hover:text-brand-blue"
          >
            {lang === 'en' ? 'SO' : 'EN'}
          </button>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen(o => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition hover:bg-white/15 active:scale-95"
          >
            <span className="text-xl leading-none">{mobileOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-brand-blue/98 px-4 py-3 shadow-inner md:hidden animate-fade-in">
          <div className="flex flex-col gap-1">
            {links.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className={`rounded-lg px-4 py-3 text-left text-sm font-semibold transition active:scale-[0.99] ${
                  page === id ? 'bg-brand-gold text-brand-blue' : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
