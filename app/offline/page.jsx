'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function OfflinePage() {
  const { t } = useI18n();
  return (
    <section className="section error-page">
      <div className="shell error-inner">
        <span className="error-code">∅</span>
        <h1>{t('offline.title')}</h1>
        <p className="lead">{t('offline.text')}</p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => window.location.reload()}>{t('offline.retry')}</button>
          <Link href="/courses/" className="btn btn-outline btn-lg">{t('cta.browse')}</Link>
        </div>
      </div>
    </section>
  );
}
