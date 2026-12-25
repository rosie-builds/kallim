'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { LEVELS } from '@/lib/curriculum';
import { buildExam, gradeExam, SKILL_LABEL, EXAM_MINUTES } from '@/lib/exam';
import { saveExam, logStudy, readProfile, bestExam } from '@/lib/study';

function mmss(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function ExamRunner({ levelId }) {
  const { pick } = useI18n();
  const [level, setLevel] = useState(levelId || 'a2');
  const [phase, setPhase] = useState('intro');
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(EXAM_MINUTES * 60);
  const [result, setResult] = useState(null);
  const [best, setBest] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    setBest(bestExam(level));
  }, [level, phase]);

  const start = () => {
    const e = buildExam(level, Date.now());
    setExam(e);
    setAnswers({});
    setIdx(0);
    setLeft(e.minutes * 60);
    setResult(null);
    setPhase('running');
  };

  useEffect(() => {
    if (phase !== 'running') return undefined;
    timer.current = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          clearInterval(timer.current);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(timer.current);
  }, [phase]);

  const submit = () => {
    if (!exam) return;
    clearInterval(timer.current);
    const graded = gradeExam(exam, answers);
    setResult(graded);
    saveExam(graded);
    logStudy({ skill: null, minutes: exam.minutes - Math.ceil(left / 60), correct: graded.correct, total: graded.total, kind: 'exam' });
    ['grammar', 'vocabulary', 'reading'].forEach((skill) => {
      const s = graded.bySkill[skill];
      if (s) logStudy({ skill, minutes: 0, correct: s.correct, total: s.total, kind: 'exam' });
    });
    setPhase('result');
  };

  useEffect(() => {
    if (phase === 'running' && left === 0) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, phase]);

  const answered = Object.keys(answers).length;
  const q = exam ? exam.questions[idx] : null;
  const profile = useMemo(() => (typeof window !== 'undefined' ? readProfile() : { name: '' }), [phase]);

  if (phase === 'intro') {
    return (
      <div className="exam-intro">
        <div className="exam-pick">
          <label htmlFor="exam-level" className="tiny-note" style={{ margin: 0 }}>{pick({ ar: 'اختار المستوى', en: 'Level' })}</label>
          <div className="level-pills">
            {LEVELS.map((l) => (
              <button key={l.id} type="button" className={`level-pill${level === l.id ? ' is-on' : ''}`} onClick={() => setLevel(l.id)}>
                {l.cefr}
              </button>
            ))}
          </div>
        </div>
        <ul className="exam-facts">
          <li><strong>{EXAM_MINUTES}</strong> {pick({ ar: 'دقيقة', en: 'minutes' })}</li>
          <li><strong>15</strong> {pick({ ar: 'سؤال', en: 'questions' })}</li>
          <li><strong>4</strong> {pick({ ar: 'مهارات', en: 'skills' })}</li>
          <li><strong>70%</strong> {pick({ ar: 'للنجاح', en: 'to pass' })}</li>
        </ul>
        <p className="muted small">
          {pick({
            ar: 'الامتحان بيتبني من محتوى المستوى نفسه: قواعد، مفردات، قراءة، واستخدام. النتيجة بتتحفظ على جهازك، ولو نجحت بتفتح الشهادة.',
            en: 'The exam is built from that level’s own content: grammar, vocabulary, reading and usage. Your result is saved on this device, and passing unlocks the certificate.',
          })}
        </p>
        {best && (
          <p className="tiny-note">
            {pick({ ar: 'أحسن نتيجة قبل كده:', en: 'Your best so far:' })} {best.correct}/{best.total} ({best.pct}%)
          </p>
        )}
        <div className="quiz-foot">
          <button type="button" className="btn btn-primary btn-lg" onClick={start}>
            {pick({ ar: 'ابدأ الامتحان', en: 'Start the exam' })}
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'running' && q) {
    const picked = answers[q.id];
    const danger = left < 60;
    return (
      <div className="exam-run">
        <div className="exam-bar">
          <span className="exam-timer" data-danger={danger ? 'true' : 'false'}>⏱ {mmss(left)}</span>
          <span className="exam-progress-text">{idx + 1} / {exam.questions.length} · {pick({ ar: 'مُجاب', en: 'answered' })} {answered}</span>
          <button type="button" className="btn btn-ghost" onClick={submit}>{pick({ ar: 'سلّم', en: 'Submit' })}</button>
        </div>
        <div className="exam-progress"><span style={{ width: `${((idx + 1) / exam.questions.length) * 100}%` }} /></div>

        <div className="exam-q">
          <span className="badge-lv">{pick(SKILL_LABEL[q.skill] || { ar: 'سؤال', en: 'Question' })}</span>
          <p className="exam-prompt" dir="auto">{pick(q.prompt)}</p>
          <div className="options" role="radiogroup">
            {q.options.map((opt, i) => (
              <button
                key={`${q.id}-${i}`}
                type="button"
                role="radio"
                aria-checked={picked === i}
                className={`option${picked === i ? ' is-picked' : ''}`}
                onClick={() => setAnswers({ ...answers, [q.id]: i })}
              >
                <span className="option-key">{String.fromCharCode(65 + i)}</span>
                <span className="option-text" dir="auto">{opt}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="exam-nav">
          <button type="button" className="btn btn-ghost" onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0}>
            {pick({ ar: 'السابق', en: 'Back' })}
          </button>
          <div className="exam-dots">
            {exam.questions.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`${pick({ ar: 'سؤال', en: 'Question' })} ${i + 1}`}
                className={`exam-dot${i === idx ? ' is-current' : ''}${typeof answers[item.id] === 'number' ? ' is-done' : ''}`}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
          {idx + 1 < exam.questions.length ? (
            <button type="button" className="btn btn-primary" onClick={() => setIdx(idx + 1)}>
              {pick({ ar: 'التالي', en: 'Next' })}
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={submit}>{pick({ ar: 'سلّم', en: 'Submit' })}</button>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'result' && result) {
    const skills = Object.keys(result.bySkill);
    return (
      <div className="exam-result">
        <div className={`result-ring${result.passed ? ' is-pass' : ''}`} style={{ '--pct': result.pct }}>
          <span>{result.pct}%</span>
        </div>
        <h3>
          {result.passed
            ? pick({ ar: 'نجحت — المستوى ده اتقفل', en: 'Passed — level cleared' })
            : pick({ ar: 'محتاج جولة تانية', en: 'Not yet — one more round' })}
        </h3>
        <p className="muted small">
          {result.correct} / {result.total} · {result.cefr} · {pick({ ar: 'النجاح من ٧٠٪', en: 'pass mark 70%' })}
        </p>

        <div className="skill-bars">
          {skills.map((s) => {
            const v = result.bySkill[s];
            const pct = Math.round((v.correct / v.total) * 100);
            return (
              <div key={s} className="skill-bar">
                <span className="skill-name">{pick(SKILL_LABEL[s] || { ar: s, en: s })}</span>
                <span className="skill-track"><span style={{ width: `${pct}%` }} data-level={pct >= 70 ? 'ok' : pct >= 40 ? 'mid' : 'low'} /></span>
                <span className="skill-pct">{v.correct}/{v.total}</span>
              </div>
            );
          })}
        </div>

        {result.wrong.length > 0 && (
          <div className="wrong-list">
            <h4>{pick({ ar: 'راجع الغلط', en: 'Review what you missed' })}</h4>
            {result.wrong.map((w) => (
              <div key={w.id} className="wrong-item">
                <p className="wrong-q" dir="auto">{pick(w.prompt)}</p>
                <p className="wrong-ans">
                  <span className="is-bad">{w.picked != null ? w.options[w.picked] : pick({ ar: 'ماتجاوبش', en: 'left blank' })}</span>
                  <span className="is-good">{w.options[w.answer]}</span>
                </p>
                {w.explain && (w.explain.ar || w.explain.en) && <p className="wrong-why">{pick(w.explain)}</p>}
                {w.href && <Link className="tiny-link" href={w.href}>{pick({ ar: 'افتح الدرس', en: 'Open the source' })}</Link>}
              </div>
            ))}
          </div>
        )}

        <div className="quiz-foot">
          <button type="button" className="btn btn-primary" onClick={start}>{pick({ ar: 'امتحان تاني', en: 'Retake' })}</button>
          {result.passed && (
            <Link className="btn btn-dark" href={`/certificate/?level=${result.level}${profile.name ? `&name=${encodeURIComponent(profile.name)}` : ''}`}>
              {pick({ ar: 'افتح الشهادة', en: 'Open certificate' })}
            </Link>
          )}
          <button type="button" className="btn btn-ghost" onClick={() => setPhase('intro')}>{pick({ ar: 'غيّر المستوى', en: 'Change level' })}</button>
        </div>
      </div>
    );
  }

  return null;
}
