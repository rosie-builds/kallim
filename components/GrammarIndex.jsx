'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { GRAMMAR, GRAMMAR_LEVELS } from '@/lib/grammar';
import LibraryTabs from './LibraryTabs';

export default function GrammarIndex() {
  const { pick } = useI18n();
  const [lv, setLv] = useState('all');
  const shown = lv === 'all' ? GRAMMAR : GRAMMAR.filter((g) => g.level === lv);
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">{pick({ ar: 'المكتبة', en: 'Library' })}</span>
          <h1>{pick({ ar: 'مكتبة القواعد', en: 'Grammar library' })}</h1>
          <p className="lead">{pick({ ar: `${GRAMMAR.length} موضوع من A1 لـ C1. كل صفحة: الفكرة، القاعدة، جدول، أمثلة، الكلمات الدالة، أخطاء العرب، وتمارين بشرح عربي.`, en: `${GRAMMAR.length} topics from A1 to C1. Every page: idea, rule, table, examples, signal words, Arabic-speaker mistakes, and explained exercises.` })}</p>
          <LibraryTabs />
          <div className="filter-row" role="tablist" style={{ marginTop: '1.4rem' }}>
            <button type="button" role="tab" aria-selected={lv === 'all'} className={`chip-btn${lv === 'all' ? ' is-on' : ''}`} onClick={() => setLv('all')}>{pick({ ar: 'كل المستويات', en: 'All levels' })}</button>
            {GRAMMAR_LEVELS.map((l) => (
              <button key={l} type="button" role="tab" aria-selected={lv === l} className={`chip-btn${lv === l ? ' is-on' : ''}`} onClick={() => setLv(l)}>{l}</button>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tight">
        <div className="shell">
          <div className="topic-grid">
            {shown.map((g) => (
              <Link key={g.slug} href={`/grammar/${g.slug}/`} className="topic-card">
                <div className="meta"><span className="badge-lv">{g.level}</span><span>{g.minutes} {pick({ ar: 'دقيقة', en: 'min' })}</span><span>{g.exercises.length} {pick({ ar: 'تمرين', en: 'exercises' })}</span></div>
                <h3>{pick(g.title)}</h3>
                <p>{pick(g.idea)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
