'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="section error-page">
      <div className="shell error-inner">
        <span className="error-code">404</span>
        <h1>{t('notfound.title')}</h1>
        <p className="lead">{t('notfound.text')}</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary btn-lg">{t('notfound.home')}</Link>
          <Link href="/courses/" className="btn btn-outline btn-lg">{t('cta.browse')}</Link>
        </div>
      </div>
    </section>
  );
}
