'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { LEVELS, lessonsOfLevel } from '@/lib/curriculum';
import Reveal from '@/components/Reveal';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function CourseIndex() {
  const { t, pick } = useI18n();
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? LEVELS : LEVELS.filter((l) => l.id === filter);

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">{t('nav.courses')}</span>
          <h1>{t('courses.title')}</h1>
          <p className="lead">{t('courses.sub')}</p>
          <div className="filter-row" role="tablist" aria-label={t('nav.courses')}>
            <button type="button" role="tab" aria-selected={filter === 'all'} className={`chip-btn${filter === 'all' ? ' is-on' : ''}`} onClick={() => setFilter('all')}>
              {t('courses.all')}
            </button>
            {LEVELS.map((l) => (
              <button key={l.id} type="button" role="tab" aria-selected={filter === l.id} className={`chip-btn${filter === l.id ? ' is-on' : ''}`} onClick={() => setFilter(l.id)}>
                {l.cefr}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="course-list">
            {shown.map((lvl, i) => (
              <Reveal key={lvl.id} delay={i * 0.04} className="course-row">
                <Link href={`/courses/${lvl.id}/`} className="course-cover">
                  <img src={`${BASE}/images/${lvl.cover}`} alt="" loading="lazy" />
                  <span className="level-tag">{lvl.cefr}</span>
                </Link>
                <div className="course-main">
                  <div className="course-head">
                    <h2>{pick(lvl.name)}</h2>
                    <span className="chip chip-ghost">{lvl.cefr}</span>
                  </div>
                  <p className="course-blurb">{pick(lvl.blurb)}</p>
                  <div className="level-meta">
                    <span>{lessonsOfLevel(lvl.id).length} {t('levels.lessons')}</span>
                    <span>{lvl.modules.length} {t('levels.modules')}</span>
                    <span>{lvl.hours} {t('levels.hours')}</span>
                  </div>
                  <ul className="module-chips">
                    {lvl.modules.map((m) => (
                      <li key={m.id}>{pick(m.title)}</li>
                    ))}
                  </ul>
                </div>
                <div className="course-side">
                  <Link href={`/courses/${lvl.id}/`} className="btn btn-primary">{t('courses.view')}</Link>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="tiny-note center">{t('courses.demo')}</p>
        </div>
      </section>
    </>
  );
}
