'use client';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { score as scoreSpeech, verdict as verdictOf, speechSupported } from '@/lib/speech';
import { logStudy } from '@/lib/study';
import Speak from './Speak';

/**
 * تدريب النطق بالميكروفون.
 * Web Speech API بيسمع الجملة، وبنقارنها كلمة بكلمة ونطلع سكور.
 * لو المتصفح مش داعم، بنعرض بديل: اكتب اللي قلته أو قيّم نفسك بعد السماع.
 */
export default function SpeechPractice({ sentences = [], onDone }) {
  const { lang, pick } = useI18n();
  const [i, setI] = useState(0);
  const [supported, setSupported] = useState(null);
  const [state, setState] = useState('idle'); // idle | listening | done | error
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [manual, setManual] = useState('');
  const [history, setHistory] = useState([]);
  const recRef = useRef(null);

  const line = sentences[i] || null;

  useEffect(() => {
    setSupported(speechSupported());
  }, []);

  useEffect(() => () => {
    try { if (recRef.current) recRef.current.abort(); } catch (e) {}
  }, []);

  const reset = () => {
    setState('idle');
    setResult(null);
    setErrorMsg('');
    setManual('');
  };

  const go = (delta) => {
    reset();
    setI((cur) => Math.max(0, Math.min(sentences.length - 1, cur + delta)));
  };

  const finish = (r) => {
    setResult(r);
    setState('done');
    const correct = r.score >= 75 ? 1 : 0;
    logStudy({ skill: 'speaking', minutes: 1, correct, total: 1, kind: 'pron' });
    setHistory((h) => [...h.slice(-4), { text: line.en, score: r.score }]);
    if (onDone) onDone(r);
  };

  const listen = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR || !line) return;
    try {
      const rec = new SR();
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 3;
      let best = '';
      rec.onresult = (e) => {
        const res = e.results[e.results.length - 1];
        if (!res) return;
        const alts = Array.from(res).map((a) => a.transcript || '');
        const transcript = alts
          .map((t) => ({ t, s: scoreSpeech(line.en, t).score }))
          .sort((a, b) => b.s - a.s)[0];
        if (transcript) best = transcript.t;
      };
      rec.onerror = (e) => {
        setState('error');
        setErrorMsg(
          e.error === 'not-allowed' || e.error === 'service-not-allowed'
            ? pick({ ar: 'المتصفح مش مسموح له بالمايك. اسمح بالوصول من إعدادات الموقع وجرّب تاني.', en: 'The browser is not allowed to use the mic. Allow it in site settings and try again.' })
            : e.error === 'no-speech'
              ? pick({ ar: 'مسمعتش حاجة. قرّب المايك واتكلم بعد ما الزرار يحمر.', en: 'I did not hear anything. Move closer and speak after the button turns red.' })
              : pick({ ar: 'حصلت مشكلة في التسجيل. جرّب تاني.', en: 'Recording failed. Try again.' })
        );
      };
      rec.onend = () => {
        if (best) finish(scoreSpeech(line.en, best));
        else setState((s) => (s === 'listening' ? 'idle' : s));
      };
      recRef.current = rec;
      setResult(null);
      setState('listening');
      rec.start();
    } catch (e) {
      setState('error');
      setErrorMsg(pick({ ar: 'المتصفح مش قادر يفتح المايك.', en: 'The browser could not open the mic.' }));
    }
  };

  if (!line) return null;

  const selfCheck = () => {
    if (!manual.trim()) return;
    finish(scoreSpeech(line.en, manual));
  };

  return (
    <div className="practice">
      <div className="practice-head">
        <span className="practice-count" dir="ltr">{i + 1} / {sentences.length}</span>
        <span className="badge-lv">{line.level || 'A2'}</span>
      </div>

      <p className="practice-sentence" dir="ltr">{line.en}</p>
      <p className="practice-ar">{line.ar}</p>

      <div className="practice-actions">
        <Speak text={line.en} label={pick({ ar: 'اسمعها الأول', en: 'Listen first' })} className="practice-listen" />
        {supported !== false && (
          <button
            type="button"
            className={`mic-btn${state === 'listening' ? ' is-listening' : ''}`}
            onClick={state === 'listening' ? () => recRef.current && recRef.current.stop() : listen}
            aria-label={pick({ ar: 'اتكلم في المايك', en: 'Speak into the mic' })}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
              <path d="M5 11a7 7 0 0014 0M12 18v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span>{state === 'listening' ? pick({ ar: 'بسمعك… اتكلم', en: 'Listening…' }) : pick({ ar: 'اتكلم', en: 'Speak' })}</span>
          </button>
        )}
      </div>

      {state === 'error' && <p className="practice-error">{errorMsg}</p>}

      {supported === false && (
        <div className="practice-fallback">
          <p className="tiny-note" style={{ marginTop: 0 }}>
            {pick({
              ar: 'المتصفح ده مش بيدعم التعرّف على الكلام. تقدر تسمع الجملة، تقولها بصوت عالي، وبعدين تكتب اللي قلته عشان نشوف الفرق.',
              en: 'This browser has no speech recognition. Listen, say the sentence out loud, then type what you said and we will compare.',
            })}
          </p>
          <div className="practice-manual">
            <input
              value={manual}
              onChange={(e) => setManual(e.target.value)}
              placeholder={pick({ ar: 'اكتب اللي قلته…', en: 'Type what you said…' })}
              dir="ltr"
              aria-label={pick({ ar: 'اكتب اللي قلته', en: 'Type what you said' })}
              onKeyDown={(e) => { if (e.key === 'Enter') selfCheck(); }}
            />
            <button type="button" className="btn btn-dark" onClick={selfCheck} disabled={!manual.trim()}>
              {pick({ ar: 'قارن', en: 'Compare' })}
            </button>
          </div>
        </div>
      )}

      {result && (
        <div className="practice-result" data-score={result.score}>
          <div className="score-ring" style={{ '--pct': result.score }}>
            <span className="score-num">{result.score}</span>
            <span className="score-unit">%</span>
          </div>
          <div className="practice-feedback">
            <p className="verdict-line">{pick(verdictOf(result.score))}</p>
            <div className="word-chips" dir="ltr">
              {result.words.map((w, idx) => (
                <span key={`${w.word}-${idx}`} className={`word-chip${w.ok ? ' is-ok' : w.near ? ' is-near' : ' is-off'}`} title={w.heard ? `heard: ${w.heard}` : 'not heard'}>
                  {w.word}
                </span>
              ))}
            </div>
            {result.heard && (
              <p className="heard-line">
                {pick({ ar: 'اللي المتصفح سمعه:', en: 'The browser heard:' })} <span dir="ltr">“{result.heard}”</span>
              </p>
            )}
            <p className="tiny-note" style={{ marginTop: '0.4rem' }}>
              {pick({
                ar: 'الأخضر اتقال صح، الأصفر قريب، والأحمر المتصفح مسمعهوش.',
                en: 'Green was clear, amber was close, red was not caught.',
              })}
            </p>
          </div>
        </div>
      )}

      <div className="practice-foot">
        <button type="button" className="btn btn-ghost" onClick={() => go(-1)} disabled={i === 0}>
          {pick({ ar: 'اللي قبلها', en: 'Previous' })}
        </button>
        <button type="button" className="btn btn-ghost" onClick={reset}>
          {pick({ ar: 'جرّب تاني', en: 'Try again' })}
        </button>
        <button type="button" className="btn btn-primary" onClick={() => go(1)} disabled={i >= sentences.length - 1}>
          {pick({ ar: 'الجملة اللي بعدها', en: 'Next sentence' })}
        </button>
      </div>

      {history.length > 0 && (
        <ul className="practice-history">
          {history.map((h, idx) => (
            <li key={`${h.text}-${idx}`}>
              <span dir="ltr">{h.text}</span>
              <strong>{h.score}%</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
