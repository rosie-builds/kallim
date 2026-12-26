'use client';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { LEVELS } from '@/lib/curriculum';
import { readLevel } from '@/lib/progress';

function makeRef() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 4; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  let out2 = '';
  for (let i = 0; i < 4; i += 1) out2 += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `KLM-${out}-${out2}`;
}

export default function SignupDialog() {
  const { t, pick } = useI18n();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState('');
  const [error, setError] = useState('');
  const [ref, setRef] = useState('');
  const dialogRef = useRef(null);
  const firstField = useRef(null);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setError('');
      setRef('');
      setLevel(readLevel() || '');
    };
    window.addEventListener('kallim:signup', onOpen);
    return () => window.removeEventListener('kallim:signup', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => firstField.current && firstField.current.focus(), 40);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      clearTimeout(timer);
    };
  }, [open]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t('signup.invalid'));
      return;
    }
    setError('');
    setRef(makeRef());
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="signup-title" ref={dialogRef}>
        <button type="button" className="modal-close" onClick={() => setOpen(false)} aria-label={t('signup.close')}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {ref ? (
          <div className="signup-done">
            <span className="done-mark" aria-hidden="true">✔</span>
            <h2 id="signup-title">{t('signup.done')}</h2>
            <p className="ref-code">{ref}</p>
            <p className="muted">{t('signup.doneText')}</p>
            <button type="button" className="btn btn-primary btn-block" onClick={() => setOpen(false)}>
              {t('signup.close')}
            </button>
          </div>
        ) : (
          <>
            <h2 id="signup-title">{t('signup.title')}</h2>
            <p className="muted">{t('signup.sub')}</p>
            <p className="local-note">
              {pick({
                ar: 'تقدمك محفوظ في المتصفح ده بس — لو مسحت بيانات المتصفح أو فتحت من جهاز تاني هيبدأ من الأول.',
                en: 'Your progress is saved in this browser only — clear your browser data or open the site on another device and it starts from the beginning.',
              })}
            </p>
            <form className="signup-form" onSubmit={submit} noValidate>
              <label>
                <span>{t('signup.name')}</span>
                <input ref={firstField} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
              </label>
              <label>
                <span>{t('signup.email')}</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" dir="ltr" required />
              </label>
              <label>
                <span>{t('signup.level')}</span>
                <select value={level} onChange={(e) => setLevel(e.target.value)}>
                  <option value="">{t('signup.levelUnknown')}</option>
                  {LEVELS.map((l) => (
                    <option key={l.id} value={l.id}>{`${l.cefr} · ${pick(l.name)}`}</option>
                  ))}
                </select>
              </label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button type="submit" className="btn btn-primary btn-block">{t('signup.submit')}</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
