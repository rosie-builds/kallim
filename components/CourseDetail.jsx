'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { getLevel, lessonsOfLevel } from '@/lib/curriculum';
import { readProgress } from '@/lib/progress';
import { useEffect, useState } from 'react';
import Reveal from '@/components/Reveal';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function CourseDetail({ levelId }) {
  const { t, pick } = useI18n();
  const level = getLevel(levelId);
  const [done, setDone] = useState({});

  useEffect(() => {
    const sync = () => setDone(readProgress().done);
    sync();
    window.addEventListener('kallim:progress', sync);
    return () => window.removeEventListener('kallim:progress', sync);
  }, []);

  if (!level) return null;
  const lessons = lessonsOfLevel(level.id);
  const doneHere = lessons.filter((l) => done[l.slug]).length;
  const pct = Math.round((doneHere / lessons.length) * 100);
  const first = lessons[0];

  return (
    <>
      <section className="course-hero">
        <div className="shell course-hero-grid">
          <div>
            <Link href="/courses/" className="back-link">← {t('nav.courses')}</Link>
            <span className="eyebrow">{`CEFR ${level.cefr} · ${pick(level.name)}`}</span>
            <h1>{pick(level.name)}</h1>
            <p className="lead">{pick(level.blurb)}</p>
            <div className="hero-actions">
              <Link href={`/lessons/${first.slug}/`} className="btn btn-primary btn-lg">{t('levels.start')}</Link>
              <Link href="/placement/" className="btn btn-outline btn-lg">{t('nav.placement')}</Link>
            </div>
            <div className="level-meta">
              <span>{lessons.length} {t('levels.lessons')}</span>
              <span>{level.modules.length} {t('levels.modules')}</span>
              <span>{level.hours} {t('levels.hours')}</span>
            </div>
            <div className="progress-line">
              <div className="level-progress"><span style={{ width: `${pct}%` }} /></div>
              <small>{`${doneHere}/${lessons.length} ${t('lesson.progress')}`}</small>
            </div>
          </div>
          <div className="course-hero-art">
            <img src={`${BASE}/images/${level.cover}`} alt="" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell course-detail-grid">
          <div>
            <h2 className="section-title sm">{t('courses.curriculum')}</h2>
            <div className="modules">
              {level.modules.map((mod) => (
                <details key={mod.id} className="module" open>
                  <summary>
                    <span>
                      <strong>{pick(mod.title)}</strong>
                      <small>{pick(mod.goal)}</small>
                    </span>
                    <span className="module-count">{`${mod.lessons.length} ${t('common.lessons')}`}</span>
                  </summary>
                  <ul className="lesson-list">
                    {mod.lessons.map((lesson) => (
                      <li key={lesson.slug}>
                        <Link href={`/lessons/${lesson.slug}/`} className="lesson-row">
                          <span className={`lesson-dot${done[lesson.slug] ? ' is-done' : ''}`} aria-hidden="true">
                            {done[lesson.slug] ? '✔' : ''}
                          </span>
                          <span className="lesson-row-main">
                            <strong>{pick(lesson.title)}</strong>
                            <small>{pick(lesson.goal)}</small>
                          </span>
                          <span className="lesson-row-meta">{`${lesson.minutes} ${t('lesson.minutes')}`}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
          <aside className="side-card">
            <h3>{t('courses.outcomes')}</h3>
            <ul className="outcomes">
              {level.outcomes.map((o) => (
                <li key={o.en}>{pick(o)}</li>
              ))}
            </ul>
            <div className="side-divider" />
            <p className="muted">{t('courses.demo')}</p>
            <Link href={`/lessons/${first.slug}/`} className="btn btn-dark btn-block">{t('levels.start')}</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
