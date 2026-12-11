'use client';
import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { addWrongWord } from '@/lib/progress';
import Speak from './Speak';

function norm(s) {
  return String(s).trim().toLowerCase().replace(/[.,!?;:'"]/g, '').replace(/\s+/g, ' ');
}

export default function Quiz({ items, kind = 'grammar', onDone, onAnswer, title }) {
  const { pick } = useI18n();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = items[i];
  const isMcq = item && item.type === 'mcq';
  const correct = useMemo(() => {
    if (!item) return false;
    if (isMcq) return picked === item.a;
    const val = norm(typed);
    if (val === norm(item.a)) return true;
    return (item.alts || []).some((x) => norm(x) === val);
  }, [item, isMcq, picked, typed]);

  if (!item && !done) return null;

  const check = () => {
    if (isMcq && picked === null) return;
    if (!isMcq && !typed.trim()) return;
    setChecked(true);
    if (correct) setScore((s) => s + 1);
    else if (!isMcq && item && item.a) addWrongWord(String(item.a));
    if (onAnswer) onAnswer({ item, correct, index: i });
  };
  const next = () => {
    setChecked(false);
    setPicked(null);
    setTyped('');
    if (i + 1 >= items.length) {
      setDone(true);
      if (onDone) onDone({ score: score + (correct && checked ? 0 : 0), total: items.length });
    } else {
      setI(i + 1);
    }
  };

  if (done) {
    const pct = Math.round((score / items.length) * 100);
    return (
      <div className="quiz">
        <p className="quiz-q">{pick({ ar: `خلصت التمرين: ${score} من ${items.length}`, en: `Done: ${score} of ${items.length}` })}</p>
        <div className="quiz-bar"><span style={{ width: `${pct}%` }} /></div>
        <p className="muted small">{pct >= 80 ? pick({ ar: 'مستوى ممتاز — كمّل للموضوع اللي بعده.', en: 'Strong result. Move on to the next topic.' }) : pick({ ar: 'راجع الشرح فوق وحاول تاني — الغلط جزء من التعلم.', en: 'Read the explanation above and try again.' })}</p>
      </div>
    );
  }

  return (
    <div className="quiz">
      <div className="quiz-head">
        <span>{title || pick({ ar: 'تمرين', en: 'Exercise' })} {i + 1} / {items.length}</span>
        <span>{score} ✔</span>
      </div>
      <div className="quiz-bar"><span style={{ width: `${((i + (checked ? 1 : 0)) / items.length) * 100}%` }} /></div>
      <p className="quiz-q" dir="ltr" style={{ textAlign: 'start' }}>{item.q}</p>
      {isMcq ? (
        <div className="options" role="radiogroup">
          {item.opts.map((opt, k) => {
            const state = checked ? (k === item.a ? ' is-correct' : k === picked ? ' is-wrong' : '') : picked === k ? ' is-picked' : '';
            return (
              <button key={opt + k} type="button" role="radio" aria-checked={picked === k} className={`option${state}`} onClick={() => { if (!checked) setPicked(k); }} disabled={checked}>
                <span className="option-key">{String.fromCharCode(65 + k)}</span>
                <span className="option-text" dir="ltr">{opt}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <input className={`fill-input${checked ? (correct ? ' is-correct' : ' is-wrong') : ''}`} value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={pick({ ar: 'اكتب الإجابة', en: 'Type your answer' })} disabled={checked} dir="ltr" onKeyDown={(e) => { if (e.key === 'Enter') { checked ? next() : check(); } }} />
      )}
      <div className="quiz-foot">
        {!checked ? (
          <button type="button" className="btn btn-dark" onClick={check} disabled={isMcq ? picked === null : !typed.trim()}>{pick({ ar: 'صحّح', en: 'Check' })}</button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={next}>{i + 1 >= items.length ? pick({ ar: 'شوف النتيجة', en: 'See result' }) : pick({ ar: 'التالي', en: 'Next' })}</button>
        )}
        {checked && <span className={`verdict${correct ? ' is-correct' : ' is-wrong'}`} role="status">{correct ? pick({ ar: 'صح ✔', en: 'Correct ✔' }) : pick({ ar: `الإجابة الصحيحة: ${isMcq ? String.fromCharCode(65 + item.a) : item.a}`, en: `Correct answer: ${isMcq ? String.fromCharCode(65 + item.a) : item.a}` })}</span>}
        {checked && !isMcq && <Speak text={String(item.a)} label={pick({ ar: 'اسمع', en: 'Listen' })} />}
      </div>
      {checked && (
        <div className={`quiz-why${correct ? '' : ' is-bad'}`}>
          <strong>{pick({ ar: 'ليه؟', en: 'Why?' })}</strong>
          {pick({ ar: item.whyAr || item.why, en: item.whyEn || item.why })}
        </div>
      )}
    </div>
  );
}
