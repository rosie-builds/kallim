'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const KEY = 'kallim:theme';
const Ctx = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState('system');
  const [resolved, setResolved] = useState('light');

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === 'light' || saved === 'dark' || saved === 'system') setModeState(saved);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const next = mode === 'system' ? (mq.matches ? 'dark' : 'light') : mode;
      document.documentElement.setAttribute('data-theme', next);
      document.documentElement.style.colorScheme = next;
      setResolved(next);
    };
    apply();
    if (mode !== 'system') return undefined;
    if (mq.addEventListener) mq.addEventListener('change', apply);
    else mq.addListener(apply);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', apply);
      else mq.removeListener(apply);
    };
  }, [mode]);

  const setMode = (next) => {
    setModeState(next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
  };

  return <Ctx.Provider value={{ mode, resolved, setMode }}>{children}</Ctx.Provider>;
}

export function useTheme() {
  const ctx = useContext(Ctx);
  if (!ctx) return { mode: 'system', resolved: 'light', setMode: () => {} };
  return ctx;
}
