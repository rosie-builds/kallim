'use client';
import { useEffect, useRef, useState } from 'react';

function words(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
}

export default function SayIt({ text, label }) {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState('idle');
  const [heard, setHeard] = useState('');
  const [score, setScore] = useState(null);
  const recRef = useRef(null);

  useEffect(() => {
    const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    setSupported(Boolean(SR));
  }, []);

  if (!supported) return null;

  const start = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try {
      const rec = new SR();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (e) => {
        const said = e.results[0][0].transcript || '';
        setHeard(said);
        const target = words(text);
        const got = new Set(words(said));
        const hit = target.filter((w) => got.has(w)).length;
        const pct = target.length ? Math.round((hit / target.length) * 100) : 0;
        setScore(pct);
        setState('done');
      };
      rec.onerror = () => setState('error');
      rec.onend = () => setState((s) => (s === 'listening' ? 'idle' : s));
      recRef.current = rec;
      rec.start();
      setState('listening');
      setScore(null);
      setHeard('');
    } catch (e) {
      setState('error');
    }
  };

  const verdict = score === null ? '' : score >= 70 ? 'قريب جدًا — كمل' : 'جرّب تاني بهدوء';

  return (
    <div style={{ marginTop: '0.5rem' }}>
      <button type="button" className={`toggle-btn${state === 'listening' ? ' is-on' : ''}`} onClick={start} disabled={state === 'listening'}>
        {state === 'listening' ? 'بسمعك… اتكلم' : (label || 'قول الجملة')}
      </button>
      {state === 'error' && <span className="tiny-note"> مفيش إذن ميكروفون أو المتصفح مش سامع. جرّب تاني أو اسمع بس.</span>}
      {score !== null && (
        <span className="tiny-note" style={{ marginInlineStart: '0.6rem' }}>
          سمعت: “{heard}” — {score}% من الكلمات. {verdict}
        </span>
      )}
    </div>
  );
}
