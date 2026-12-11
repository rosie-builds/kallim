'use client';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';

export default function Exercise({ exercise, onSolved, compact = false }) {
  const { t, pick } = useI18n();
  const [choice, setChoice] = useState(null);
  const [text, setText] = useState('');
  const [checked, setChecked] = useState(false);

  const isMcq = exercise.type === 'mcq';
  const correct = isMcq
    ? choice === exercise.answer
    : text.trim().toLowerCase().replace(/[.,!?]/g, '') === String(exercise.answer).toLowerCase();

  const check = () => {
    if (isMcq && choice === null) return;
    if (!isMcq && !text.trim()) return;
    setChecked(true);
    if (correct && onSolved) onSolved();
  };

  const reset = () => {
    setChecked(false);
    setChoice(null);
    setText('');
  };

  return (
    <div className={`exercise${compact ? ' exercise-compact' : ''}`}>
      <p className="exercise-prompt">{pick(exercise.prompt)}</p>

      {isMcq ? (
        <div className="options" role="radiogroup" aria-label={t('lesson.exercise')}>
          {exercise.options.map((opt, i) => {
            const state = checked ? (i === exercise.answer ? ' is-correct' : i === choice ? ' is-wrong' : '') : choice === i ? ' is-picked' : '';
            return (
              <button
                key={opt}
                type="button"
                role="radio"
                aria-checked={choice === i}
                className={`option${state}`}
                onClick={() => { if (!checked) setChoice(i); }}
                disabled={checked}
              >
                <span className="option-key">{String.fromCharCode(65 + i)}</span>
                <span className="option-text">{opt}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <input
          className={`fill-input${checked ? (correct ? ' is-correct' : ' is-wrong') : ''}`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('lesson.answerPlaceholder')}
          disabled={checked}
          dir="ltr"
          aria-label={t('lesson.exercise')}
          onKeyDown={(e) => { if (e.key === 'Enter') check(); }}
        />
      )}

      <div className="exercise-actions">
        {!checked ? (
          <button type="button" className="btn btn-dark" onClick={check} disabled={isMcq ? choice === null : !text.trim()}>
            {t('lesson.check')}
          </button>
        ) : (
          <button type="button" className="btn btn-ghost" onClick={reset}>
            {t('lesson.retry')}
          </button>
        )}
        {checked && (
          <span className={`verdict${correct ? ' is-correct' : ' is-wrong'}`} role="status">
            {correct ? t('lesson.correct') : t('lesson.wrong')}
          </span>
        )}
      </div>

      {checked && (
        <div className={`explain${correct ? ' is-correct' : ''}`}>
          <strong>{t('lesson.explain')}</strong>
          <p>{pick(exercise.explain)}</p>
        </div>
      )}
    </div>
  );
}
