'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { CONVERSATIONS, conversation } from '@/lib/conversations';
import { markLibrary } from '@/lib/progress';
import Quiz from './Quiz';
import LibraryTabs from './LibraryTabs';
import Speak from './Speak';
import SayIt from './SayIt';

export default function ConversationView({ slug }) {
  const { pick } = useI18n();
  const c = conversation(slug);
  const [showAr, setShowAr] = useState(false);
  const [role, setRole] = useState(null);
  const [revealed, setRevealed] = useState({});
  if (!c) return null;
  const idx = CONVERSATIONS.findIndex((x) => x.slug === slug);
  const prev = CONVERSATIONS[idx - 1];
  const next = CONVERSATIONS[idx + 1];

  return (
    <article className="section">
      <div className="shell">
        <nav className="crumbs">
          <Link href="/conversations/">{pick({ ar: 'المحادثات', en: 'Conversations' })}</Link>
          <span>/</span>
          <span>{pick(c.title)}</span>
        </nav>
        <header style={{ marginTop: '1.2rem' }}>
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span className="badge-lv">{c.level}</span>
            <span className="muted small">{c.lines.length} {pick({ ar: 'سطر', en: 'lines' })}</span>
          </div>
          <h1>{pick(c.title)}</h1>
          <p className="lead">{pick(c.goal)}</p>
        </header>

        <div className="dlg-tools">
          <button type="button" className={`toggle-btn${showAr ? ' is-on' : ''}`} onClick={() => setShowAr((v) => !v)} aria-pressed={showAr}>
            {pick({ ar: 'الترجمة العربية', en: 'Arabic translation' })}
          </button>
          <button type="button" className={`toggle-btn${role === 'A' ? ' is-on' : ''}`} onClick={() => { setRole(role === 'A' ? null : 'A'); setRevealed({}); }} aria-pressed={role === 'A'}>
            {pick({ ar: 'أنا A — خبّي سطور A', en: 'I am A — hide A' })}
          </button>
          <button type="button" className={`toggle-btn${role === 'B' ? ' is-on' : ''}`} onClick={() => { setRole(role === 'B' ? null : 'B'); setRevealed({}); }} aria-pressed={role === 'B'}>
            {pick({ ar: 'أنا B — خبّي سطور B', en: 'I am B — hide B' })}
          </button>
        </div>
        {role && <p className="tiny-note">{pick({ ar: 'سطورك مخفية. قولها بصوت عالي الأول، وبعدها اضغط "اكشف" عشان تقارن.', en: 'Your lines are hidden. Say them out loud first, then reveal to compare.' })}</p>}

        <div className="dlg">
          {c.lines.map((l, i) => {
            const hidden = role === l.s && !revealed[i];
            return (
              <div key={i} className={`dlg-row ${l.s === 'B' ? 'b' : ''}`}>
                <span className="dlg-who">{l.s}</span>
                <div className={`dlg-bubble${hidden ? ' is-hidden' : ''}`}>
                  <div className="dlg-en" dir="ltr" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span>{l.en}</span>
                    {!hidden && <Speak text={l.en} label="" />}
                  </div>
                  {showAr && !hidden && <div className="dlg-ar">{l.ar}</div>}
                  {role === l.s && !hidden && <SayIt text={l.en} label={pick({ ar: 'قول سطرك', en: 'Say your line' })} />}
                  {hidden && <button type="button" className="toggle-btn" onClick={() => setRevealed((r) => ({ ...r, [i]: true }))}>{pick({ ar: 'اكشف سطري', en: 'Reveal my line' })}</button>}
                </div>
              </div>
            );
          })}
        </div>

        <section className="topic-block">
          <h2>{pick({ ar: 'جمل مهمة', en: 'Key phrases' })}</h2>
          <div className="phrases">
            {c.phrases.map((p, i) => (
              <div className="phrase-row" key={i}>
                <span className="en" dir="ltr">{p.en}</span>
                <span className="ar">{p.ar}</span>
                <Speak text={p.en} label={pick({ ar: 'اسمع', en: 'Listen' })} />
              </div>
            ))}
          </div>
        </section>

        <section className="topic-block">
          <h2>{pick({ ar: 'أسئلة الفهم', en: 'Comprehension' })}</h2>
          <Quiz
            items={c.questions.map((q) => ({ type: 'mcq', q: pick(q.q), opts: q.opts, a: q.a, why: q.why.ar, whyEn: q.why.en }))}
            title={pick({ ar: 'سؤال', en: 'Question' })}
            onDone={() => markLibrary('conv', slug, { done: true })}
          />
        </section>

        <div className="lesson-nav">
          {prev ? <Link href={`/conversations/${prev.slug}/`} className="lesson-nav-link">← {pick(prev.title)}</Link> : <span />}
          {next ? <Link href={`/conversations/${next.slug}/`} className="lesson-nav-link">{pick(next.title)} →</Link> : <span />}
        </div>
        <LibraryTabs />
      </div>
    </article>
  );
}
