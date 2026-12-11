'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { READINGS, reading } from '@/lib/reading';
import { markLibrary } from '@/lib/progress';
import Quiz from './Quiz';
import LibraryTabs from './LibraryTabs';
import Speak from './Speak';

export default function ReadingView({ slug }) {
  const { pick, lang } = useI18n();
  const r = reading(slug);
  const [font, setFont] = useState(1.05);
  if (!r) return null;
  const idx = READINGS.findIndex((x) => x.slug === slug);
  const prev = READINGS[idx - 1];
  const next = READINGS[idx + 1];
  const words = r.text.join(' ').split(/\s+/).length;

  return (
    <article className="section">
      <div className="shell">
        <nav className="crumbs">
          <Link href="/reading/">{pick({ ar: 'القراءة', en: 'Reading' })}</Link>
          <span>/</span>
          <span>{pick(r.title)}</span>
        </nav>
        <header style={{ marginTop: '1.2rem' }}>
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
            <span className="badge-lv">{r.level}</span>
            <span className="muted small">{words} {pick({ ar: 'كلمة', en: 'words' })}</span>
            <span className="muted small">{r.minutes} {pick({ ar: 'دقيقة', en: 'min' })}</span>
          </div>
          <h1>{pick(r.title)}</h1>
        </header>

        <div className="dlg-tools">
          <button type="button" className="toggle-btn" onClick={() => setFont((f) => Math.max(0.95, f - 0.05))} aria-label="smaller">A−</button>
          <button type="button" className="toggle-btn" onClick={() => setFont((f) => Math.min(1.35, f + 0.05))} aria-label="bigger">A+</button>
          <Speak text={r.text.join(' ')} label={pick({ ar: 'اسمع القطعة', en: 'Listen to the passage' })} />
        </div>

        <div className="passage" dir="ltr" style={{ fontSize: `${font}rem`, textAlign: 'start' }}>
          {r.text.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <p className="tiny-note">{r.source.name} · {r.source.licence}</p>

        <section className="topic-block">
          <h2>{pick({ ar: 'كلمات صعبة', en: 'Glossary' })}</h2>
          <div className="glossary">
            {r.glossary.map((g, i) => (
              <div className="gloss-item" key={i}><strong dir="ltr">{g.w}</strong> — {g.ar}</div>
            ))}
          </div>
        </section>

        <section className="topic-block">
          <h2>{pick({ ar: 'أسئلة الفهم', en: 'Comprehension' })}</h2>
          <Quiz
            items={r.questions.map((q) => ({ type: 'mcq', q: pick(q.q), opts: q.opts, a: q.a, why: q.why.ar, whyEn: q.why.en }))}
            title={pick({ ar: 'سؤال', en: 'Question' })}
            onDone={() => markLibrary('reading', slug, { done: true })}
          />
        </section>

        <div className="lesson-nav">
          {prev ? <Link href={`/reading/${prev.slug}/`} className="lesson-nav-link">← {pick(prev.title)}</Link> : <span />}
          {next ? <Link href={`/reading/${next.slug}/`} className="lesson-nav-link">{pick(next.title)} →</Link> : <span />}
        </div>
        <LibraryTabs />
      </div>
    </article>
  );
}
