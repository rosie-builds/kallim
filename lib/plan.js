// خطة الـ ٣٠ يوم — بتتولد من نتيجة اختبار المستوى
import { GRAMMAR } from './grammar';
import { CONVERSATIONS } from './conversations';
import { READINGS } from './reading';
import { DECKS } from './vocab';

const LEVEL_RANK = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
const LEVEL_CEFR = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1' };

function pickFrom(list, level, offset, count) {
  const target = LEVEL_RANK[LEVEL_CEFR[level]] || 2;
  const sorted = [...list].sort((a, b) => Math.abs(LEVEL_RANK[a.level] - target) - Math.abs(LEVEL_RANK[b.level] - target));
  const out = [];
  for (let i = 0; i < count; i++) out.push(sorted[(offset + i) % sorted.length]);
  return out;
}

export function buildPlan(result) {
  const level = result.level || 'a1';
  const grammar = pickFrom(GRAMMAR, level, 0, 30);
  const conv = pickFrom(CONVERSATIONS, level, 0, 30);
  const read = pickFrom(READINGS, level, 0, 30);
  const decks = DECKS.map((d) => d.id);
  const weak = Object.entries(result.per || {}).sort((a, b) => a[1].pct - b[1].pct)[0];
  const days = [];
  for (let i = 0; i < 30; i++) {
    const focus = weak && (i % 3 === 0) ? weak[0] : null;
    days.push({
      day: i + 1,
      grammar: grammar[i].slug,
      conversation: conv[i].slug,
      reading: read[i].slug,
      deck: decks[i % decks.length],
      focus,
      minutes: 20 + (i % 3) * 5,
    });
  }
  return {
    level,
    createdAt: Date.now(),
    per: result.per,
    overallPct: result.overallPct,
    days,
  };
}

export function planTitle(plan) {
  return LEVEL_CEFR[plan.level] || 'A1';
}
