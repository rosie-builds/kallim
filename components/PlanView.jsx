'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { readPlan, togglePlanDay, planDone } from '@/lib/progress';
import { grammarTopic } from '@/lib/grammar';
import { conversation } from '@/lib/conversations';
import { reading } from '@/lib/reading';
import { deck } from '@/lib/vocab';

export default function PlanView() {
  const { pick } = useI18n();
  const [plan, setPlan] = useState(null);
  const [done, setDone] = useState({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPlan(readPlan());
    setDone(planDone());
    setReady(true);
  }, []);

  if (!ready) return null;
  if (!plan) {
    return (
      <div className="quiz">
        <p className="quiz-q">{pick({ ar: 'لسه مفيش خطة.', en: 'No plan yet.' })}</p>
        <p className="muted">{pick({ ar: 'اعمل اختبار المستوى الأول (٢٠ سؤال)، وهنعمل خطة ٣٠ يوم على مقاس نتيجتك.', en: 'Take the 20-question placement test and we build a 30-day plan from your result.' })}</p>
        <div className="quiz-foot"><Link href="/placement/" className="btn btn-primary">{pick({ ar: 'اعمل الاختبار', en: 'Take the test' })}</Link></div>
      </div>
    );
  }

  const total = plan.days.length;
  const doneCount = Object.keys(done).length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <div>
      <div className="plan-hero" style={{ marginBottom: '2rem' }}>
        <div className="quiz">
          <span className="eyebrow">{pick({ ar: 'خطتك', en: 'Your plan' })}</span>
          <h2 style={{ marginBottom: '0.5rem' }}>{pick({ ar: `مستواك ${String(plan.level).toUpperCase()} · ٣٠ يوم`, en: `Level ${String(plan.level).toUpperCase()} · 30 days` })}</h2>
          <p className="muted small">{pick({ ar: `${doneCount} من ${total} يوم خلصت.`, en: `${doneCount} of ${total} days done.` })}</p>
          <div className="quiz-bar" style={{ marginTop: '0.9rem' }}><span style={{ width: `${pct}%` }} /></div>
          <div className="quiz-foot">
            <Link href="/placement/" className="btn btn-ghost">{pick({ ar: 'أعد الاختبار واعمل خطة جديدة', en: 'Retake the test and regenerate' })}</Link>
          </div>
        </div>
        <div className="quiz">
          <h3 style={{ marginBottom: '0.8rem' }}>{pick({ ar: 'تحليل المهارات', en: 'Skill breakdown' })}</h3>
          <div className="skill-bars">
            {plan.per && Object.entries(plan.per).map(([k, v]) => (
              <div className="skill-bar" key={k}>
                <span>{pick({ grammar: { ar: 'القواعد', en: 'Grammar' }, vocab: { ar: 'المفردات', en: 'Vocabulary' }, reading: { ar: 'القراءة', en: 'Reading' } }[k])}</span>
                <span className="track"><span style={{ width: `${v.pct}%` }} /></span>
                <span className="muted small">{String(v.level).toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="day-grid">
        {plan.days.map((d) => {
          const g = grammarTopic(d.grammar);
          const c = conversation(d.conversation);
          const r = reading(d.reading);
          const k = deck(d.deck);
          const isDone = Boolean(done[d.day]);
          return (
            <div className={`day-row${isDone ? ' is-done' : ''}`} key={d.day}>
              <span className="day-num">{pick({ ar: 'يوم', en: 'Day' })} {d.day}</span>
              <div className="day-tasks">
                {g && <Link href={`/grammar/${g.slug}/`}>{pick({ ar: 'قواعد', en: 'Grammar' })}: {pick(g.title)}</Link>}
                {c && <Link href={`/conversations/${c.slug}/`}>{pick({ ar: 'محادثة', en: 'Conversation' })}: {pick(c.title)}</Link>}
                {r && <Link href={`/reading/${r.slug}/`}>{pick({ ar: 'قراءة', en: 'Reading' })}: {pick(r.title)}</Link>}
                {k && <Link href={`/vocabulary/?deck=${k.id}`}>{pick({ ar: 'مفردات', en: 'Vocab' })}: {pick(k.title)}</Link>}
              </div>
              <button type="button" className={`day-check${isDone ? ' is-on' : ''}`} onClick={() => setDone(togglePlanDay(d.day))}>
                {isDone ? pick({ ar: 'خلصت ✔', en: 'Done ✔' }) : pick({ ar: 'علّم', en: 'Mark' })}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
