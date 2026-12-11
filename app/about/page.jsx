'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { TEACHERS } from '@/lib/content';
import { TOTAL_LESSONS, LEVELS } from '@/lib/curriculum';
import { openSignup } from '@/lib/progress';
import Reveal from '@/components/Reveal';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function AboutPage() {
  const { t, pick } = useI18n();
  return (
    <>
      <section className="page-hero">
        <div className="shell about-hero">
          <div>
            <span className="eyebrow">{t('nav.about')}</span>
            <h1>{t('about.title')}</h1>
            <p className="lead">{t('about.lead')}</p>
            <div className="hero-actions">
              <button type="button" className="btn btn-primary btn-lg" onClick={openSignup}>{t('cta.start')}</button>
              <Link href="/contact/" className="btn btn-outline btn-lg">{t('nav.contact')}</Link>
            </div>
          </div>
          <img className="about-art" src={`${BASE}/images/about-classroom.webp`} alt="" />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="section-title sm">{t('about.method')}</h2>
          <div className="method-grid">
            {[1, 2, 3].map((n, i) => (
              <Reveal key={n} delay={i * 0.06} className="method-card">
                <span className="step-num">{`0${n}`}</span>
                <h3>{t(`about.method${n}`)}</h3>
                <p>{t(`about.method${n}t`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="section-title sm">{t('teachers.title')}</h2>
          <div className="teacher-grid about-teachers">
            {TEACHERS.map((person, i) => (
              <Reveal key={person.id} delay={i * 0.05} className="teacher-card">
                <div className="teacher-photo">
                  <img src={`${BASE}/images/${person.image}`} alt={pick(person.name)} loading="lazy" />
                </div>
                <h3>{pick(person.name)}</h3>
                <span className="teacher-role">{pick(person.role)}</span>
                <p>{pick(person.bio)}</p>
                <div className="teacher-meta">
                  <span>{pick(person.languages)}</span>
                  <span>{`${person.years} ${t('common.min') === 'min' ? 'yrs' : 'سنة'}`}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell stats-band">
          <div><strong>{TOTAL_LESSONS}</strong><span>{t('levels.lessons')}</span></div>
          <div><strong>{LEVELS.length}</strong><span>{t('levels.modules')}</span></div>
          <div><strong>7</strong><span>{t('lesson.minutes')}</span></div>
          <div><strong>100%</strong><span>{t('common.free')}</span></div>
        </div>
        <p className="tiny-note center">{t('about.demo')}</p>
      </section>
    </>
  );
}
