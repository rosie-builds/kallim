'use client';
// محرك المراجعة المتباعدة — جدولة بسيطة بنظام الصناديق + معامل سهولة
// التخزين: localStorage على الجهاز، مفتاح kallim:srs2

const KEY = 'kallim:srs2';
const LEGACY = 'kallim:srs';
export const DAY = 86400000;
const AGAIN_MS = 10 * 60 * 1000; // ١٠ دقايق

function read() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    }
    const legacy = localStorage.getItem(LEGACY);
    if (legacy) {
      const old = JSON.parse(legacy);
      const migrated = {};
      Object.keys(old || {}).forEach((id) => {
        const box = old[id].box || 1;
        const days = [0, 0, 1, 3, 7, 21][box] ?? 1;
        migrated[id] = {
          ease: 2.5,
          interval: days,
          due: old[id].due || Date.now() + days * DAY,
          reps: old[id].seen || 0,
          lapses: old[id].wrong || 0,
          last: old[id].last || Date.now(),
        };
      });
      localStorage.setItem(KEY, JSON.stringify(migrated));
      return migrated;
    }
  } catch (e) {}
  return {};
}

function write(cards) {
  try {
    localStorage.setItem(KEY, JSON.stringify(cards));
    window.dispatchEvent(new CustomEvent('kallim:srs'));
  } catch (e) {}
}

export function allCards() {
  return read();
}

export function cardOf(id) {
  return read()[id] || null;
}

/** أضف بطاقة جديدة للطابور (متاحة فورًا) */
export function introduce(id, extra) {
  const cards = read();
  if (cards[id]) return cards[id];
  cards[id] = { ease: 2.5, interval: 0, due: Date.now(), reps: 0, lapses: 0, last: Date.now(), ...(extra || {}) };
  write(cards);
  return cards[id];
}

/** سجّل كلمة غلطت فيها — ترجع فورًا للمراجعة */
export function missWord(id) {
  const cards = read();
  const cur = cards[id];
  cards[id] = cur
    ? { ...cur, interval: 0, due: Date.now(), lapses: (cur.lapses || 0) + 1, last: Date.now() }
    : { ease: 2.5, interval: 0, due: Date.now(), reps: 0, lapses: 1, last: Date.now() };
  write(cards);
}

/**
 * صحّح البطاقة.
 * grade: again | hard | good | easy
 */
export function gradeCard(id, grade) {
  const cards = read();
  const cur = cards[id] || { ease: 2.5, interval: 0, reps: 0, lapses: 0 };
  let ease = cur.ease || 2.5;
  let interval = cur.interval || 0;
  let due;
  let lapses = cur.lapses || 0;

  if (grade === 'again') {
    ease = Math.max(1.3, ease - 0.2);
    interval = 0;
    lapses += 1;
    due = Date.now() + AGAIN_MS;
  } else if (grade === 'hard') {
    ease = Math.max(1.3, ease - 0.05);
    interval = interval ? Math.max(1, interval * 1.2) : 1;
    due = Date.now() + interval * DAY;
  } else if (grade === 'easy') {
    ease = Math.min(3.2, ease + 0.15);
    interval = interval ? interval * ease * 1.35 : 2;
    due = Date.now() + interval * DAY;
  } else {
    interval = interval ? interval * ease : 1;
    due = Date.now() + interval * DAY;
  }

  interval = Math.min(interval, 365);
  cards[id] = { ease, interval, due, reps: (cur.reps || 0) + 1, lapses, last: Date.now(), lastGrade: grade };
  write(cards);
  return cards[id];
}

/** الطابور: المستحق دلوقتي، واللي هيرجع بعدين */
export function queue(ids, now = Date.now()) {
  const cards = read();
  const due = [];
  const later = [];
  const fresh = [];
  ids.forEach((id) => {
    const c = cards[id];
    if (!c) fresh.push({ id, card: null });
    else if (c.due <= now) due.push({ id, card: c });
    else later.push({ id, card: c });
  });
  due.sort((a, b) => a.card.due - b.card.due);
  later.sort((a, b) => a.card.due - b.card.due);
  return { due, later, fresh };
}

export function nextDue(ids) {
  const cards = read();
  let min = null;
  ids.forEach((id) => {
    const c = cards[id];
    if (!c) return;
    if (min === null || c.due < min) min = c.due;
  });
  return min;
}

export function srsSummary(ids) {
  const cards = read();
  const now = Date.now();
  let dueNow = 0;
  let learning = 0;
  let mature = 0;
  let unseen = 0;
  ids.forEach((id) => {
    const c = cards[id];
    if (!c) { unseen += 1; return; }
    if (c.due <= now) dueNow += 1;
    if ((c.interval || 0) >= 7) mature += 1;
    else learning += 1;
  });
  return { dueNow, learning, mature, unseen, total: ids.length };
}
