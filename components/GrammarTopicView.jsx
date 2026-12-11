'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { grammarTopic, GRAMMAR } from '@/lib/grammar';
import { markLibrary, isLibraryDone } from '@/lib/progress';
import { useEffect, useState } from 'react';
import Quiz from './Quiz';
import LibraryTabs from './LibraryTabs';
import Speak from './Speak';

export default function GrammarTopicView({ slug }) {
  const { pick } = useI18n();
  const g = grammarTopic(slug);
  const [done, setDone] = useState(false);
  useEffect(() => { setDone(isLibraryDone('grammar', slug)); }, [slug]);
  if (!g) return null;
  const idx = GRAMMAR.findIndex((x) => x.slug === slug);
  const prev = GRAMMAR[idx - 1];
  const next = GRAMMAR[idx + 1];

  return (
    <article className="section">
      <div className="shell">
        <nav className="crumbs" aria-label="breadcrumb">
          <Link href="/library/">{pick({ ar: 'المكتبة', en: 'Library' })}</Link>
          <span>/</span>
          <Link href="/grammar/">{pick({ ar: 'القواعد', en: 'Grammar' })}</Link>
          <span>/</span>
          <span>{pick(g.title)}</span>
        </nav>
        <header style={{ marginTop: '1.2rem' }}>
          <div className="topic-card .meta" style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span className="badge-lv">{g.level}</span>
            <span className="muted small">{g.minutes} {pick({ ar: 'دقيقة', en: 'min' })}</span>
            {done && <span className="chip chip-done">{pick({ ar: 'خلصته ✔', en: 'Done ✔' })}</span>}
          </div>
          <h1>{pick(g.title)}</h1>
        </header>

        <div className="topic-body">
          <section className="topic-block">
            <div className="idea-box">
              <span className="eyebrow">{pick({ ar: 'الفكرة في سطر', en: 'The idea in one line' })}</span>
              <p>{pick(g.idea)}</p>
            </div>
          </section>

          <section className="topic-block">
            <h2>{pick({ ar: 'القاعدة', en: 'The rule' })}</h2>
            <ul className="rule-list">
              {g.rule.map((r, i) => <li key={i}>{pick(r)}</li>)}
            </ul>
          </section>

          {g.table && (
            <section className="topic-block">
              <h2>{pick({ ar: 'الجدول', en: 'The table' })}</h2>
              <div style={{ overflowX: 'auto' }}>
                <table className="gram-table">
                  <thead><tr>{g.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                  <tbody>
                    {g.table.rows.map((row, i) => <tr key={i}>{row.map((c, k) => <td key={k} dir={k === 0 ? undefined : 'ltr'}>{c}</td>)}</tr>)}
                  </tbody>
                </table>
              </div>
              {g.table.note && <p className="table-note">{pick(g.table.note)}</p>}
            </section>
          )}

          {g.contrast && (
            <section className="topic-block">
              <h2>{pick({ ar: 'الصح والغلط', en: 'Wrong and right' })}</h2>
              <div className="contrast">
                <div className="wrong"><span className="tag">{pick({ ar: 'غلط', en: 'WRONG' })}</span><span dir="ltr">{g.contrast.wrong.en}</span><div className="dlg-ar">{g.contrast.wrong.ar}</div></div>
                <div className="right"><span className="tag">{pick({ ar: 'صح', en: 'RIGHT' })}</span><span dir="ltr">{g.contrast.right.en}</span><div className="dlg-ar">{g.contrast.right.ar}</div></div>
              </div>
              <p className="muted small">{pick(g.contrast.why)}</p>
            </section>
          )}

          <section className="topic-block">
            <h2>{pick({ ar: 'أمثلة', en: 'Examples' })}</h2>
            <div className="ex-list">
              {g.examples.map((e, i) => (
                <div className="ex-row" key={i}>
                  <span className="en" dir="ltr">{e.en}</span>
                  <span className="ar">{e.ar}</span>
                  <Speak text={e.en} label={pick({ ar: 'اسمع', en: 'Listen' })} />
                </div>
              ))}
            </div>
          </section>

          <section className="topic-block">
            <h2>{pick({ ar: 'الكلمات الدالة', en: 'Signal words' })}</h2>
            <p className="muted small" style={{ marginBottom: '0.8rem' }}>{pick({ ar: 'لو شفت الكلمة دي، اعرف إن الزمن أو التركيب ده هو المقصود.', en: 'If you see one of these, you know which structure is expected.' })}</p>
            <div className="signal-grid">
              {g.signal.map((s, i) => (
                <div className="signal-item" key={i}>
                  <span className="w" dir="ltr">{s.w}</span>
                  <span className="ex" dir="ltr">{s.ex}</span>
                  <span className="ar">{s.ar}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="topic-block">
            <h2>{pick({ ar: 'أخطاء العرب الشائعة', en: 'Common Arabic-speaker mistakes' })}</h2>
            {g.mistakes.map((m, i) => (
              <div className="mistake" key={i}>
                <div className="pair">
                  <span className="x" dir="ltr">{m.wrong}</span>
                  <span className="v" dir="ltr">{m.right}</span>
                </div>
                <p className="why">{pick({ ar: m.why, en: m.why })}</p>
                {m.arWhy && <p className="arwhy">{m.arWhy}</p>}
              </div>
            ))}
          </section>

          <section className="topic-block">
            <h2>{pick({ ar: 'تمارين', en: 'Exercises' })}</h2>
            <Quiz
              items={g.exercises}
              title={pick({ ar: 'تمرين', en: 'Exercise' })}
              onAnswer={(a) => { if (a.correct) markLibrary('grammar', slug, { at: Date.now() }); }}
              onDone={() => { markLibrary('grammar', slug, { done: true }); setDone(true); }}
            />
          </section>

          <div className="lesson-nav">
            {prev ? <Link href={`/grammar/${prev.slug}/`} className="lesson-nav-link">← {pick(prev.title)}</Link> : <span />}
            {next ? <Link href={`/grammar/${next.slug}/`} className="lesson-nav-link">{pick(next.title)} →</Link> : <span />}
          </div>
          <LibraryTabs />
        </div>
      </div>
    </article>
  );
}
