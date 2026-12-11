'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { TRAVEL, travelScript } from '@/lib/travel';
import { markLibrary } from '@/lib/progress';
import Speak from './Speak';
import SayIt from './SayIt';
import LibraryTabs from './LibraryTabs';

export default function TravelView({ slug }) {
  const { pick } = useI18n();
  const t = travelScript(slug);
  const [showAr, setShowAr] = useState(false);
  const [rehearse, setRehearse] = useState(false);
  const [open, setOpen] = useState({});
  if (!t) return null;
  const i = TRAVEL.findIndex((x) => x.slug === slug);
  const prev = TRAVEL[i - 1];
  const next = TRAVEL[i + 1];

  return (
    <article className="section">
      <div className="shell">
        <nav className="crumbs">
          <Link href="/travel/">{pick({ ar: 'لما تسافر', en: 'Travel English' })}</Link>
          <span>/</span>
          <span>{pick(t.title)}</span>
        </nav>
        <header style={{ marginTop: '1.2rem' }}>
          <span className="badge-lv">{t.level}</span>
          <h1 style={{ marginTop: '0.5rem' }}>{pick(t.title)}</h1>
          <p className="lead">{pick(t.goal)}</p>
        </header>

        <div className="dlg-tools">
          <button type="button" className={`toggle-btn${showAr ? ' is-on' : ''}`} onClick={() => setShowAr((v) => !v)}>{pick({ ar: 'الترجمة العربية', en: 'Arabic translation' })}</button>
          <button type="button" className={`toggle-btn${rehearse ? ' is-on' : ''}`} onClick={() => { setRehearse((v) => !v); setOpen({}); }}>{pick({ ar: 'وضع التمثيل: خبّي سطوري', en: 'Rehearse: hide my lines' })}</button>
        </div>

        <div className="dlg">
          {t.steps.map((s, k) => {
            const hidden = rehearse && !open[k];
            return (
              <div key={k} style={{ display: 'grid', gap: '0.45rem', padding: '0.7rem 0', borderBottom: '1px solid var(--line)' }}>
                <div className="dlg-row">
                  <span className="dlg-who">A</span>
                  <div className={`dlg-bubble${hidden ? ' is-hidden' : ''}`}>
                    <div className="dlg-en" dir="ltr" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span>{s.say.en}</span>
                      {!hidden && <Speak text={s.say.en} label="" />}
                    </div>
                    {showAr && !hidden && <div className="dlg-ar">{s.say.ar}</div>}
                    {hidden && (
                      <button type="button" className="toggle-btn" onClick={() => setOpen((o) => ({ ...o, [k]: true }))}>{pick({ ar: 'اكشف سطري', en: 'Reveal my line' })}</button>
                    )}
                  </div>
                </div>
                {!hidden && <SayIt text={s.say.en} label={pick({ ar: 'قول الجملة', en: 'Say the line' })} />}
                <div className="dlg-row b">
                  <span className="dlg-who">B</span>
                  <div className="dlg-bubble">
                    <div className="dlg-en" dir="ltr" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span>{s.they.en}</span>
                      <Speak text={s.they.en} label="" />
                    </div>
                    {showAr && <div className="dlg-ar">{s.they.ar}</div>}
                  </div>
                </div>
                <div style={{ paddingInlineStart: '2.6rem' }}>
                  <p className="tiny-note" style={{ marginBottom: '0.2rem' }}>{pick({ ar: 'ممكن ترد بإيه:', en: 'You can answer:' })}</p>
                  {s.answers.map((a, j) => (
                    <div key={j} className="phrase-row" style={{ marginBottom: '0.3rem' }}>
                      <span className="en" dir="ltr">{a.en}</span>
                      <span className="ar">{a.ar}</span>
                      <Speak text={a.en} label="" />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <section className="topic-block">
          <h2>{pick({ ar: 'جمل مهمة', en: 'Key phrases' })}</h2>
          <div className="phrases">
            {t.phrases.map((p, k) => (
              <div className="phrase-row" key={k}>
                <span className="en" dir="ltr">{p.en}</span>
                <span className="ar">{p.ar}</span>
                <Speak text={p.en} label="" />
              </div>
            ))}
          </div>
        </section>

        <section className="topic-block">
          <h2>{pick({ ar: 'نصيحة سفر', en: 'Travel tip' })}</h2>
          {t.tips.map((x, k) => <p key={k} className="muted">{pick(x)}</p>)}
        </section>

        <div className="quiz-foot" style={{ marginBottom: '1.4rem' }}>
          <button type="button" className="btn btn-primary" onClick={() => markLibrary('travel', slug, { done: true })}>{pick({ ar: 'خلصت التمرين', en: 'Mark as rehearsed' })}</button>
        </div>

        <div className="lesson-nav">
          {prev ? <Link href={`/travel/${prev.slug}/`} className="lesson-nav-link">← {pick(prev.title)}</Link> : <span />}
          {next ? <Link href={`/travel/${next.slug}/`} className="lesson-nav-link">{pick(next.title)} →</Link> : <span />}
        </div>
        <LibraryTabs />
      </div>
    </article>
  );
}
