import { THEME } from '../constants/theme';
import { useLang } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-neutral-800 bg-neutral-900 px-6 py-8 text-center text-[13px] leading-relaxed text-white/45">
      <div className="mb-1">
        <span className="font-semibold text-white">{THEME.appName}</span>
        {' — '}
        {t.builtFor}{' '}
        <a
          href={THEME.universityWebsite}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-brand-gold no-underline transition hover:text-brand-gold/90 hover:underline"
        >
          {THEME.universityName}
        </a>
      </div>
      <div>
        {THEME.address} · {THEME.email} · {THEME.phone}
      </div>
    </footer>
  );
}
