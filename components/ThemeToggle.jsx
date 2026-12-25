'use client';
import { useTheme } from '@/lib/theme';
import { useI18n } from '@/lib/i18n';

const ORDER = ['system', 'light', 'dark'];

export default function ThemeToggle() {
  const { mode, resolved, setMode } = useTheme();
  const { pick } = useI18n();
  const next = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
  const label = {
    system: pick({ ar: 'الثيم: زي النظام', en: 'Theme: system' }),
    light: pick({ ar: 'الثيم: فاتح', en: 'Theme: light' }),
    dark: pick({ ar: 'الثيم: غامق', en: 'Theme: dark' }),
  }[mode];

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={() => setMode(next)}
      aria-label={`${label} — ${pick({ ar: 'بدّل', en: 'switch' })}`}
      title={label}
    >
      {mode === 'system' ? (
        <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : resolved === 'dark' ? (
        <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 019.5 4a7 7 0 1010.5 10.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}
