'use client';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { PLANS, FAQ } from '@/lib/content';
import { openSignup } from '@/lib/progress';
import Reveal from '@/components/Reveal';

export default function PricingPage() {
  const { t, pick, lang } = useI18n();
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <section className="page-hero center">
        <div className="shell">
          <span className="eyebrow">{t('pricing.eyebrow')}</span>
          <h1>{t('pricing.title')}</h1>
          <p className="lead">{t('pricing.sub')}</p>
          <div className="billing-toggle" role="group" aria-label={t('pricing.title')}>
            <button type="button" className={!yearly ? 'is-on' : ''} onClick={() => setYearly(false)} aria-pressed={!yearly}>
              {t('pricing.monthly')}
            </button>
            <button type="button" className={yearly ? 'is-on' : ''} onClick={() => setYearly(true)} aria-pressed={yearly}>
              {t('pricing.yearly')}
              <span className="save-tag">{t('pricing.save')}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section pricing">
        <div className="shell plan-grid">
          {PLANS.map((plan, i) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <Reveal key={plan.id} delay={i * 0.05} className={`plan${plan.popular ? ' is-popular' : ''}`}>
                {plan.popular && <span className="plan-flag">{t('pricing.popular')}</span>}
                <h2>{pick(plan.name)}</h2>
                <span className="plan-tag">{pick(plan.tagline)}</span>
                <div className="plan-price">
                  {price === 0 ? (
                    <>
                      <strong dir="ltr">0</strong>
                      <span>{lang === 'ar' ? 'جنيه' : 'EGP'}</span>
                    </>
                  ) : (
                    <>
                      <strong>{price.toLocaleString(lang === 'ar' ? 'en-US' : 'en-US')}</strong>
                      <span>{yearly ? t('pricing.yr') : t('pricing.mo')}</span>
                    </>
                  )}
                </div>
                {price !== 0 && (
                  <p className="plan-billed">{`${t('pricing.billed')} ${yearly ? `${plan.yearly.toLocaleString('en-US')} ${t('pricing.yr')}` : `${plan.monthly.toLocaleString('en-US')} ${t('pricing.mo')}`}`}</p>
                )}
                <ul className="plan-features">
                  {plan.features.map((f) => (
                    <li key={f.en}>{pick(f)}</li>
                  ))}
                </ul>
                <button type="button" className={`btn btn-block ${plan.popular ? 'btn-primary' : 'btn-outline'}`} onClick={openSignup}>
                  {t(plan.cta)}
                </button>
              </Reveal>
            );
          })}
        </div>
        <p className="tiny-note center">{t('pricing.demo')}</p>
      </section>

      <section className="section faq">
        <div className="shell faq-grid">
          <div>
            <h2 className="section-title sm">FAQ</h2>
            <p className="muted">{t('contact.sub')}</p>
          </div>
          <div className="faq-list">
            {FAQ.map((item) => (
              <details key={item.q.en} className="faq-item">
                <summary>{pick(item.q)}</summary>
                <p>{pick(item.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
