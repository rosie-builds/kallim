'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { PLACEMENT, PLACEMENT_BANDS } from '@/lib/content';
import { LEVELS, lessonsOfLevel } from '@/lib/curriculum';
import { saveLevel, readLevel } from '@/lib/progress';
import Reveal from '@/components/Reveal';

export default function PlacementPage() {
  const { t, pick } = useI18n();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);
  const [current, setCurrent] = useState(null);

  useEffect(() => { setCurrent(readLevel()); }, []);

  const total = PLACEMENT.length;
  const q = PLACEMENT[step];
  const answered = answers[q?.id] !== undefined;
  const score = useMemo(
    () => PLACEMENT.reduce((acc, item) => (answers[item.id] === item.answer ? acc + 1 : acc), 0),
    [answers]
  );
  const band = PLACEMENT_BANDS.find((b) => score <= b.max) || PLACEMENT_BANDS[PLACEMENT_BANDS.length - 1];
  const level = LEVELS.find((l) => l.id === band.level) || LEVELS[0];

  const choose = (i) => setAnswers((a) => ({ ...a, [q.id]: i }));
  const finish = () => {
    saveLevel(band.level);
    setSaved(true);
    setFinished(true);
  };
  const restart = () => {
    setAnswers({});
    setStep(0);
    setFinished(false);
    setSaved(false);
  };

  return (
    <section className="section placement">
      <div className="shell placement-grid">
        <div className="placement-copy">
          <span className="eyebrow">{t('test.eyebrow')}</span>
          <h1>{t('test.title')}</h1>
          <p className="lead">{t('test.sub')}</p>
          <ul className="placement-points">
            <li>{`${total} ${t('test.q')}`}</li>
            <li>{t('test.saved')}</li>
            <li>{pick(LEVELS[0].name)} → {pick(LEVELS[LEVELS.length - 1].name)}</li>
          </ul>
          {current && !finished && (
            <p className="muted">{`${t('test.result')}: ${current.toUpperCase()}`}</p>
          )}
        </div>

        <div className="placement-card">
          {!finished ? (
            <>
              <div className="test-top">
                <span className="muted">{`${t('test.q')} ${step + 1} ${t('test.of')} ${total}`}</span>
                <span className="test-score">{`${Object.keys(answers).length}/${total}`}</span>
              </div>
              <div className="test-bar" aria-hidden="true">
                <span style={{ width: `${((step + 1) / total) * 100}%` }} />
              </div>
              <p className="test-prompt">{pick(q.prompt)}</p>
              <div className="options" role="radiogroup" aria-label={t('test.title')}>
                {q.options.map((opt, i) => (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={answers[q.id] === i}
                    className={`option${answers[q.id] === i ? ' is-picked' : ''}`}
                    onClick={() => choose(i)}
                  >
                    <span className="option-key">{String.fromCharCode(65 + i)}</span>
                    <span className="option-text">{opt}</span>
                  </button>
                ))}
              </div>
              <div className="test-nav">
                <button type="button" className="btn btn-ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                  {t('test.prev')}
                </button>
                {step < total - 1 ? (
                  <button type="button" className="btn btn-primary" onClick={() => answered && setStep((s) => s + 1)} disabled={!answered}>
                    {t('test.next')}
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary" onClick={finish} disabled={!answered}>
                    {t('test.finish')}
                  </button>
                )}
              </div>
              {!answered && <p className="tiny-note">{t('test.answerAll')}</p>}
            </>
          ) : (
            <Reveal className="result-card">
              <span className="eyebrow">{t('test.result')}</span>
              <div className="result-level">{level.cefr}</div>
              <h2>{pick(level.name)}</h2>
              <p>{pick(level.blurb)}</p>
              <div className="result-score">
                <strong>{`${score}/${total}`}</strong>
                <span>{t('test.correct')}</span>
              </div>
              {saved && <p className="tiny-note">{t('test.saved')}</p>}
              <div className="result-actions">
                <Link href={`/courses/${level.id}/`} className="btn btn-primary btn-lg">
                  {t('test.recommend')} {level.cefr}
                </Link>
                <button type="button" className="btn btn-ghost" onClick={restart}>{t('test.retake')}</button>
              </div>
              <p className="muted small">{`${lessonsOfLevel(level.id).length} ${t('levels.lessons')} · ${level.modules.length} ${t('levels.modules')}`}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
