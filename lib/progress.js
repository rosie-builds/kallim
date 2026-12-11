'use client';

const KEY = 'kallim:progress';
const LEVEL_KEY = 'kallim:level';
const PLACEMENT_KEY = 'kallim:placement';
const PLAN_KEY = 'kallim:plan';
const SRS_KEY = 'kallim:srs';
const LIB_KEY = 'kallim:library';

function readJson(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('kallim:progress'));
  } catch (e) {}
}

export function readProgress() {
  const p = readJson(KEY, { done: {} });
  return { done: p.done && typeof p.done === 'object' ? p.done : {} };
}

export function markLessonDone(slug, score) {
  const p = readProgress();
  p.done[slug] = { score, at: Date.now() };
  writeJson(KEY, p);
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

/* ---------- library progress (grammar / conversations / reading) ---------- */
export function readLibrary() {
  return readJson(LIB_KEY, {});
}
export function markLibrary(kind, slug, extra) {
  const all = readLibrary();
  all[`${kind}:${slug}`] = { at: Date.now(), ...(extra || {}) };
  writeJson(LIB_KEY, all);
}
export function isLibraryDone(kind, slug) {
  return Boolean(readLibrary()[`${kind}:${slug}`]);
}

/* ---------- placement + plan ---------- */
export function readPlacement() {
  return readJson(PLACEMENT_KEY, null);
}
export function savePlacement(result) {
  writeJson(PLACEMENT_KEY, { ...result, at: Date.now() });
  saveLevel(result.level);
}
export function readPlan() {
  return readJson(PLAN_KEY, null);
}
export function savePlan(plan) {
  writeJson(PLAN_KEY, plan);
}
export function planDone() {
  const p = readJson(PLAN_KEY, null);
  return p && p.done && typeof p.done === 'object' ? p.done : {};
}
export function togglePlanDay(day) {
  const p = readJson(PLAN_KEY, null);
  if (!p) return {};
  p.done = p.done && typeof p.done === 'object' ? p.done : {};
  if (p.done[day]) delete p.done[day];
  else p.done[day] = Date.now();
  writeJson(PLAN_KEY, p);
  return p.done;
}
export function clearPlan() {
  try {
    localStorage.removeItem(PLAN_KEY);
    window.dispatchEvent(new CustomEvent('kallim:progress'));
  } catch (e) {}
}

/* ---------- spaced repetition (vocabulary + wrong answers) ---------- */
export function readSrs() {
  return readJson(SRS_KEY, {});
}
function nextInterval(box, correct) {
  const b = correct ? Math.min((box || 1) + 1, 5) : 1;
  const days = [0, 0, 1, 3, 7, 21][b] ?? 1;
  return { box: b, due: Date.now() + days * 86400000 };
}
export function gradeCard(id, correct) {
  const srs = readSrs();
  const cur = srs[id] || { box: 1, seen: 0, wrong: 0 };
  const n = nextInterval(cur.box, correct);
  srs[id] = { ...cur, ...n, seen: (cur.seen || 0) + 1, wrong: (cur.wrong || 0) + (correct ? 0 : 1), last: Date.now() };
  writeJson(SRS_KEY, srs);
  return srs;
}
export function dueCards(ids) {
  const srs = readSrs();
  const now = Date.now();
  return ids.filter((id) => !srs[id] || srs[id].due <= now);
}
export function addWrongWord(word) {
  if (!word) return;
  const srs = readSrs();
  if (srs[word]) {
    srs[word].due = Date.now();
    srs[word].box = 1;
    writeJson(SRS_KEY, srs);
  } else {
    srs[word] = { box: 1, seen: 0, wrong: 1, due: Date.now(), last: Date.now(), auto: true };
    writeJson(SRS_KEY, srs);
  }
}

export function openSignup() {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('kallim:signup'));
}
