'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { BANK, SKILLS, scoreTest, nextItem } from '@/lib/placement';
import { buildPlan } from '@/lib/plan';
import { savePlacement, savePlan, readPlacement } from '@/lib/progress';
import { LEVELS } from '@/lib/curriculum';
import Speak from './Speak';

const TOTAL = 20;

export default function PlacementTest() {
  const { pick } = useI18n();
  const [step, setStep] = useState(0);
  const [skillIdx, setSkillIdx] = useState(0);
  const [difficulty, setDifficulty] = useState({ grammar: 2, vocab: 2, reading: 2 });
  const [asked, setAsked] = useState({ grammar: [], vocab: [], reading: [] });
  const [answers, setAnswers] = useState([]);
  const [current, setCurrent] = useState(() => BANK.grammar.find((q) => q.d === 2));
  const [result, setResult] = useState(null);
  const [plan, setPlan] = useState(null);

  const skill = SKILLS[skillIdx];

  const record = (chosen) => {
    const it = current;
    const correct = chosen === it.a;
    const newAnswers = [...answers, { skill: skill.key, d: it.d, a: it.a, chosen, q: it.q }];
    setAnswers(newAnswers);
    const newAsked = { ...asked, [skill.key]: [...asked[skill.key], it.q] };
    setAsked(newAsked);
    const nd = Math.max(1, Math.min(3, correct ? it.d + 1 : it.d - 1));
    const newDiff = { ...difficulty, [skill.key]: nd };
    setDifficulty(newDiff);

    const done = newAnswers.length;
    if (done >= TOTAL) {
      const sc = scoreTest(newAnswers);
      const p = buildPlan(sc);
      savePlacement(sc);
      savePlan(p);
      setResult(sc);
      setPlan(p);
      return;
    }
    // next skill: round-robin weighted by counts
    const counts = {};
    for (const s of SKILLS) counts[s.key] = newAnswers.filter((x) => x.skill === s.key).length;
    let nextSkillIdx = skillIdx;
    for (let i = 1; i <= SKILLS.length; i++) {
      const cand = (skillIdx + i) % SKILLS.length;
      if (counts[SKILLS[cand].key] < SKILLS[cand].count) { nextSkillIdx = cand; break; }
    }
    const nextSkill = SKILLS[nextSkillIdx];
    const ni = nextItem(nextSkill.key, newAsked[nextSkill.key], newDiff[nextSkill.key]);
    setSkillIdx(nextSkillIdx);
    setCurrent(ni);
    setStep(done);
  };

  const levelName = (id) => {
    const l = LEVELS.find((x) => x.id === id);
    return l ? l.cefr : String(id).toUpperCase();
  };

  if (result) {
    return (
      <div className="placement-card">
        <span className="eyebrow">{pick({ ar: 'نتيجتك', en: 'Your result' })}</span>
        <div className="result-level">{levelName(result.level)}</div>
        <h2>{pick({ ar: `مستواك ${levelName(result.level)}`, en: `Your level: ${levelName(result.level)}` })}</h2>
        <p className="muted">{pick({ ar: 'ده محسوب من ٢٠ سؤال تكيفية: الأسئلة بتصعب أو تسهل حسب إجاباتك.', en: 'Computed from 20 adaptive questions that got harder or easier as you answered.' })}</p>
        <div className="skill-bars" style={{ marginBlock: '1.4rem' }}>
          {SKILLS.map((s) => {
            const d = result.per[s.key];
            return (
              <div className="skill-bar" key={s.key}>
                <span>{pick(s)}</span>
                <span className="track"><span style={{ width: `${d.pct}%` }} /></span>
                <span className="muted small">{levelName(d.level)}</span>
              </div>
            );
          })}
        </div>
        <div className="result-actions">
          <Link href="/plan/" className="btn btn-primary btn-lg">{pick({ ar: 'شوف خطة الـ ٣٠ يوم', en: 'See my 30-day plan' })}</Link>
          <button type="button" className="btn btn-ghost" onClick={() => { setResult(null); setPlan(null); setAnswers([]); setAsked({ grammar: [], vocab: [], reading: [] }); setDifficulty({ grammar: 2, vocab: 2, reading: 2 }); setSkillIdx(0); setStep(0); setCurrent(BANK.grammar.find((q) => q.d === 2)); }}>{pick({ ar: 'أعد الاختبار', en: 'Retake the test' })}</button>
        </div>
        {plan && <p className="tiny-note">{pick({ ar: 'خطتك اتحفظت على الجهاز — تقدر ترجع لها في أي وقت.', en: 'Your plan is saved on this device.' })}</p>}
      </div>
    );
  }

  if (!current) return null;
  const opts = current.opts;

  return (
    <div className="placement-card">
      <div className="test-top">
        <span className="muted">{pick(skill)} · {step + 1} / {TOTAL}</span>
        <span className="test-score">{pick({ ar: 'مستوى السؤال', en: 'Item level' })}: {current.d === 1 ? 'A1–A2' : current.d === 2 ? 'B1' : 'B2–C1'}</span>
      </div>
      <div className="test-bar" aria-hidden="true"><span style={{ width: `${(step / TOTAL) * 100}%` }} /></div>
      <p className="test-prompt" dir="ltr" style={{ textAlign: 'start' }}>{current.q}</p>
      <div className="options" role="radiogroup" aria-label={pick({ ar: 'اختر إجابة', en: 'Choose an answer' })}>
        {opts.map((o, i) => (
          <button key={o + i} type="button" role="radio" aria-checked={false} className="option" onClick={() => record(i)}>
            <span className="option-key">{String.fromCharCode(65 + i)}</span>
            <span className="option-text" dir="ltr">{o}</span>
          </button>
        ))}
      </div>
      <p className="tiny-note">{pick({ ar: 'مفيش رجوع للخلف — الاختبار بيتكيف مع إجاباتك.', en: 'No going back: the test adapts to each answer.' })}</p>
    </div>
  );
}
