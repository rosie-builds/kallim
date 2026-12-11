'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { GRAMMAR } from '@/lib/grammar';
import { READINGS } from '@/lib/reading';
import { ALL_WORDS } from '@/lib/vocab';
import { dueCards } from '@/lib/progress';
import Quiz from './Quiz';
import Speak from './Speak';

export default function DailyDrill() {
  const { pick } = useI18n();
  const [seed, setSeed] = useState(null);
  useEffect(() => {
    const d = new Date();
    const n = d.getFullYear() * 1000 + (d.getMonth() + 1) * 40 + d.getDate();
    setSeed(n);
  }, []);
  if (seed === null) return null;
  const g = GRAMMAR[seed % GRAMMAR.length];
  const r = READINGS[seed % READINGS.length];
  const word = ALL_WORDS[seed % ALL_WORDS.length];
  const due = dueCards(ALL_WORDS.map((w) => w.id));
  const gItem = g.exercises[seed % g.exercises.length];
  const rItem = r.questions[seed % r.questions.length];

  return (
    <div style={{ display: 'grid', gap: '1.2rem' }}>
      <div className="quiz">
        <div className="quiz-head"><span>{pick({ ar: 'كلمة اليوم', en: 'Word of the day' })}</span><span>{due.length} {pick({ ar: 'مستحق', en: 'due' })}</span></div>
        <p className="quiz-q" dir="ltr" style={{ textAlign: 'start' }}>{word.w}</p>
        <p className="muted">{word.ar} — <span dir="ltr">{word.ex}</span></p>
        <div className="quiz-foot">
          <Speak text={word.w} label={pick({ ar: 'اسمع', en: 'Listen' })} />
          <Link href="/vocabulary/" className="btn btn-ghost">{pick({ ar: 'راجع المستحق', en: 'Review due cards' })}</Link>
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '0.6rem' }}>{pick({ ar: 'قواعد: ', en: 'Grammar: ' })}{pick(g.title)}</h3>
        <Quiz items={[{ type: gItem.type, q: gItem.q, opts: gItem.opts, a: gItem.a, alts: gItem.alts, why: gItem.why, whyEn: gItem.whyEn }]} title={pick({ ar: 'تمرين', en: 'Exercise' })} />
        <p className="tiny-note"><Link href={`/grammar/${g.slug}/`}>{pick({ ar: 'افتح الموضوع كامل', en: 'Open the full topic' })} →</Link></p>
      </div>

      <div>
        <h3 style={{ marginBottom: '0.6rem' }}>{pick({ ar: 'قراءة: ', en: 'Reading: ' })}{pick(r.title)}</h3>
        <Quiz items={[{ type: 'mcq', q: pick(rItem.q), opts: rItem.opts, a: rItem.a, why: rItem.why.ar, whyEn: rItem.why.en }]} title={pick({ ar: 'سؤال', en: 'Question' })} />
        <p className="tiny-note"><Link href={`/reading/${r.slug}/`}>{pick({ ar: 'افتح القطعة', en: 'Open the passage' })} →</Link></p>
      </div>
    </div>
  );
}
