'use client';

const KEY = 'kallim:progress';
const LEVEL_KEY = 'kallim:level';

export function readProgress() {
  if (typeof window === 'undefined') return { done: {} };
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== 'object') return { done: {} };
    return { done: parsed.done && typeof parsed.done === 'object' ? parsed.done : {} };
  } catch (e) {
    return { done: {} };
  }
}

export function markLessonDone(slug, score) {
  const p = readProgress();
  p.done[slug] = { score, at: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
    window.dispatchEvent(new CustomEvent('kallim:progress'));
  } catch (e) {}
  return p;
}

export function doneCount() {
  return Object.keys(readProgress().done).length;
}

export function readLevel() {
  if (typeof window === 'undefined') return null;
  try {
    const v = localStorage.getItem(LEVEL_KEY);
    return v && ['a1', 'a2', 'b1', 'b2', 'c1'].includes(v) ? v : null;
  } catch (e) {
    return null;
  }
}

export function saveLevel(level) {
  try {
    localStorage.setItem(LEVEL_KEY, level);
    window.dispatchEvent(new CustomEvent('kallim:progress'));
  } catch (e) {}
}

export function openSignup() {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('kallim:signup'));
}
