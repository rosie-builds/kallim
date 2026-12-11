'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { READINGS, READING_LEVELS } from '@/lib/reading';
import LibraryTabs from './LibraryTabs';

export default function ReadingIndex() {
  const { pick } = useI18n();
  const [lv, setLv] = useState('all');
  const shown = lv === 'all' ? READINGS : READINGS.filter((r) => r.level === lv);
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">{pick({ ar: 'المكتبة', en: 'Library' })}</span>
          <h1>{pick({ ar: 'تدريب القراءة', en: 'Reading practice' })}</h1>
          <p className="lead">{pick({ ar: `${READINGS.length} قطعة متدرجة من A1 لـ C1. كل قطعة فيها مسرد للكلمات الصعبة وأسئلة فهم (الفكرة، التفصيل، الاستنتاج، معنى الكلمة) مع شرح عربي ليه.', en: `${READINGS.length} graded passages from A1 to C1, each with a glossary and comprehension questions (main idea, detail, inference, vocabulary) explained in Arabic.` })}</p>
          <LibraryTabs />
          <div className="filter-row" role="tablist" style={{ marginTop: '1.4rem' }}>
            <button type="button" role="tab" aria-selected={lv === 'all'} className={`chip-btn${lv === 'all' ? ' is-on' : ''}`} onClick={() => setLv('all')}>{pick({ ar: 'كل المستويات', en: 'All levels' })}</button>
            {READING_LEVELS.map((l) => (
              <button key={l} type="button" role="tab" aria-selected={lv === l} className={`chip-btn${lv === l ? ' is-on' : ''}`} onClick={() => setLv(l)}>{l}</button>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tight">
        <div className="shell">
          <div className="topic-grid">
            {shown.map((r) => (
              <Link key={r.slug} href={`/reading/${r.slug}/`} className="topic-card">
                <div className="meta"><span className="badge-lv">{r.level}</span><span>{r.questions.length} {pick({ ar: 'سؤال', en: 'questions' })}</span><span>{r.minutes} {pick({ ar: 'دقيقة', en: 'min' })}</span></div>
                <h3>{pick(r.title)}</h3>
                <p>{r.text[0].slice(0, 110)}…</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
