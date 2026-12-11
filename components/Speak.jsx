'use client';
import { useEffect, useState } from 'react';

export default function Speak({ text, label, className = '' }) {
  const [ok, setOk] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOk(typeof window !== 'undefined' && 'speechSynthesis' in window);
  }, []);
  if (!ok) return null;
  const say = () => {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.9;
      u.onstart = () => setOn(true);
      u.onend = () => setOn(false);
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
  return (
    <button type="button" className={`speak ${on ? 'is-on' : ''} ${className}`} onClick={say} aria-label={label || 'Listen'}>
      <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
      <span>{label || 'اسمع'}</span>
    </button>
  );
}
