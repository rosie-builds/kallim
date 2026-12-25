'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { openSignup } from '@/lib/progress';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '/', key: 'nav.home' },
  { href: '/courses/', key: 'nav.courses' },
  { href: '/library/', key: 'nav.library' },
  { href: '/exam/', key: 'nav.exam' },
  { href: '/dashboard/', key: 'nav.dashboard' },
  { href: '/plan/', key: 'nav.plan' },
];

// روابط الموبايل: كل حاجة، عشان محدش يدوّر
const MOBILE_EXTRA = [
  { href: '/review/', key: 'nav.review' },
  { href: '/pronunciation/', key: 'nav.pron' },
  { href: '/vocabulary/', key: 'nav.vocab' },
  { href: '/certificate/', key: 'nav.certificate' },
  { href: '/placement/', key: 'nav.placement' },
  { href: '/travel/', key: 'nav.travel' },
  { href: '/search/', key: 'nav.search' },
];

export default function Header() {
  const { t, lang, setLang } = useI18n();
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, '')));

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label={t('brand')}>
          <Logo />
          <span className="brand-text">
            <strong>{t('brand')}</strong>
            <small>{t('brand.tag')}</small>
          </span>
        </Link>

        <nav className="nav" aria-label={t('nav.home')}>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`nav-link${isActive(l.href) ? ' is-active' : ''}`}>
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/search/" className="icon-btn" aria-label={t('nav.search')} title={t('nav.search')}>
            <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.9" />
              <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="lang-pill"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            aria-label={t('lang.label')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <span>{t('lang.switch')}</span>
          </button>
          <button type="button" className="btn btn-primary header-cta" onClick={openSignup}>
            {t('cta.start')}
          </button>
          <button
            type="button"
            className={`burger${open ? ' is-open' : ''}`}
            aria-label={open ? t('menu.close') : t('menu.open')}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {open && (
        <>
          <button type="button" className="mobile-backdrop" aria-label={t('menu.close')} onClick={() => setOpen(false)} />
          <div className="mobile-panel">
            <nav className="mobile-nav">
              {[...LINKS, ...MOBILE_EXTRA].map((l) => (
                <Link key={l.href} href={l.href} className={`mobile-link${isActive(l.href) ? ' is-active' : ''}`} onClick={() => setOpen(false)}>
                  {t(l.key)}
                </Link>
              ))}
            </nav>
            <div className="mobile-actions">
              <button type="button" className="btn btn-primary" onClick={() => { setOpen(false); openSignup(); }}>
                {t('cta.startLong')}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
                {t('lang.switch')}
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
