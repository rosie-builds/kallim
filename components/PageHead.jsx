'use client';
import { useI18n } from '@/lib/i18n';

export default function PageHead({ eyebrow, ar, en, leadAr, leadEn }) {
  const { pick } = useI18n();
  return (
    <div>
      <span className="eyebrow">{pick({ ar: eyebrow.ar, en: eyebrow.en })}</span>
      <h1>{pick({ ar, en })}</h1>
      {leadAr && <p className="lead">{pick({ ar: leadAr, en: leadEn })}</p>}
    </div>
  );
}
