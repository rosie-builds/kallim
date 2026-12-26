'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import Logo from './Logo';

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <div className="brand brand-light">
            <Logo />
            <span className="brand-text">
              <strong>{t('brand')}</strong>
              <small>{t('brand.tag')}</small>
            </span>
          </div>
          <p className="footer-about">{t('footer.about')}</p>
          <p className="footer-demo">{t('footer.demo')}</p>
        </div>

        <div className="footer-col">
          <h3>{t('footer.learn')}</h3>
          <Link href="/courses/">{t('nav.courses')}</Link>
          <Link href="/placement/">{t('nav.placement')}</Link>
          <Link href="/lessons/a1-hi-im/">{t('sample.title')}</Link>
        </div>

        <div className="footer-col">
          <h3>{t('footer.company')}</h3>
          <Link href="/about/">{t('nav.about')}</Link>
          <Link href="/pricing/">{t('nav.pricing')}</Link>
          <Link href="/contact/">{t('nav.contact')}</Link>
        </div>

        <div className="footer-col">
          <h3>{t('footer.legal')}</h3>
          <Link href="/privacy/">{t('footer.privacy')}</Link>
          <Link href="/terms/">{t('footer.terms')}</Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span className="footer-copy"><span>{t('brand')}</span><span dir="ltr">© 2026</span><span>·</span><span>{t('footer.rights')}</span></span>
        <span className="demo-chip">{t('demo.badge')}</span>
      </div>
    </footer>
  );
}
