'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { getLesson, getNextLesson, getLevel, lessonsOfLevel } from '@/lib/curriculum';
import { readProgress, markLessonDone } from '@/lib/progress';
import Exercise from '@/components/Exercise';
import SpeechPractice from '@/components/SpeechPractice';
import Reveal from '@/components/Reveal';

function speak(text) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = 0.92;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export default function LessonView({ slug }) {
  const { t, pick } = useI18n();
  const lesson = getLesson(slug);
  const [solved, setSolved] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!lesson) return;
    const p = readProgress();
    setDone(Boolean(p.done[lesson.slug]));
  }, [lesson]);

  if (!lesson) return null;
  const level = getLevel(lesson.levelId);
  const next = getNextLesson(slug);
  const siblings = lessonsOfLevel(lesson.levelId);
  const index = siblings.findIndex((l) => l.slug === slug) + 1;

  const complete = () => {
    markLessonDone(lesson.slug, solved ? 1 : 0);
    setDone(true);
  };

  return (
    <article className="lesson">
      <div className="shell lesson-grid">
        <div className="lesson-main">
          <nav className="crumbs" aria-label="breadcrumb">
            <Link href="/courses/">{t('nav.courses')}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/courses/${lesson.levelId}/`}>{lesson.cefr} {pick(level.name)}</Link>
            <span aria-hidden="true">/</span>
            <span>{pick(lesson.moduleTitle)}</span>
          </nav>

          <header className="lesson-head">
            <span className="chip">{`${lesson.cefr} · ${t('common.level')}`}</span>
            <h1>{pick(lesson.title)}</h1>
            <p className="lead">{pick(lesson.goal)}</p>
            <div className="lesson-meta">
              <span>{`${lesson.minutes} ${t('lesson.minutes')}`}</span>
              <span>{`${t('lesson.progress')} ${index}/${siblings.length}`}</span>
              {done && <span className="chip chip-done">{t('lesson.done')}</span>}
            </div>
          </header>

          <Reveal className="lesson-block">
            <h2 className="block-title">{t('lesson.goal')}</h2>
            <p className="block-text">{pick(lesson.goal)}</p>
          </Reveal>

          <Reveal className="lesson-block">
            <h2 className="block-title">{t('lesson.phrases')}</h2>
            <ul className="phrase-list">
              {lesson.phrases.map((p) => (
                <li key={p.en}>
                  <div className="phrase-en">
                    <span dir="ltr">{p.en}</span>
                    <button type="button" className="listen" onClick={() => speak(p.en)} aria-label={`${t('lesson.listen')}: ${p.en}`}>
                      <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 9v6h3.5L13 20V4L7.5 9H4z" fill="currentColor" />
                        <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                      <span>{t('lesson.listen')}</span>
                    </button>
                  </div>
                  <span className="phrase-ar">{p.ar}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lesson-block">
            <h2 className="block-title">{pick({ ar: 'اتكلم', en: 'Speak it' })}</h2>
            <p className="block-text muted small">
              {pick({ ar: 'شغّل المايك وقول جمل الدرس. بنقارن كلمة بكلمة ونطلع سكور.', en: 'Turn on the mic and say the lesson phrases. We compare word by word and score it.' })}
            </p>
            <SpeechPractice sentences={lesson.phrases.map((p) => ({ en: p.en, ar: p.ar, level: lesson.cefr }))} />
          </Reveal>

          <Reveal className="lesson-block">
            <h2 className="block-title">{t('lesson.exercise')}</h2>
            <Exercise exercise={lesson.exercise} onSolved={() => setSolved(true)} />
          </Reveal>

          <div className="lesson-foot">
            <button type="button" className={`btn ${done ? 'btn-ghost' : 'btn-primary'} btn-lg`} onClick={complete} disabled={done}>
              {done ? t('lesson.done') : t('lesson.complete')}
            </button>
            {next && (
              <Link href={`/lessons/${next.slug}/`} className="btn btn-outline btn-lg">
                {t('lesson.next')} · {pick(next.title)}
              </Link>
            )}
          </div>
        </div>

        <aside className="lesson-side">
          <div className="side-card sticky">
            <h3>{pick(level.name)}</h3>
            <ul className="lesson-nav">
              {siblings.map((l) => (
                <li key={l.slug}>
                  <Link href={`/lessons/${l.slug}/`} className={`lesson-nav-link${l.slug === slug ? ' is-current' : ''}`}>
                    <span>{pick(l.title)}</span>
                    <small>{`${l.minutes}′`}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}
