// بحث واحد على كل محتوى المنصة: دروس، مفردات، محادثات، قراءة، قواعد، سفر.
import { ALL_LESSONS } from './curriculum';
import { DECKS } from './vocab';
import { CONVERSATIONS } from './conversations';
import { READINGS } from './reading';
import { GRAMMAR } from './grammar';
import { TRAVEL } from './travel';

export const TYPES = {
  lesson: { ar: 'درس', en: 'Lesson' },
  vocab: { ar: 'كلمة', en: 'Word' },
  conversation: { ar: 'محادثة', en: 'Conversation' },
  reading: { ar: 'قراءة', en: 'Reading' },
  grammar: { ar: 'قواعد', en: 'Grammar' },
  travel: { ar: 'سفر', en: 'Travel' },
};

function stripAr(s) {
  return String(s || '')
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');
}

export function norm(s) {
  return stripAr(String(s || '').toLowerCase()).replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
}

let INDEX = null;

export function buildIndex() {
  if (INDEX) return INDEX;
  const items = [];

  ALL_LESSONS.forEach((l) => {
    items.push({
      type: 'lesson',
      title: { ar: l.title.ar, en: l.title.en },
      sub: { ar: `${l.cefr} · ${l.moduleTitle.ar}`, en: `${l.cefr} · ${l.moduleTitle.en}` },
      href: `/lessons/${l.slug}/`,
      text: [l.title.ar, l.title.en, l.goal.ar, l.goal.en, ...(l.phrases || []).map((p) => `${p.en} ${p.ar}`), l.exercise?.prompt?.ar, l.exercise?.prompt?.en].join(' '),
    });
  });

  DECKS.forEach((d) => {
    d.words.forEach((w, i) => {
      items.push({
        type: 'vocab',
        title: { ar: w.ar, en: w.w },
        sub: { ar: `${d.title.ar} · ${d.level}`, en: `${d.title.en} · ${d.level}` },
        href: '/review/',
        text: [w.w, w.ar, w.ex, w.exAr].join(' '),
      });
      void i;
    });
  });

  CONVERSATIONS.forEach((c) => {
    items.push({
      type: 'conversation',
      title: c.title,
      sub: { ar: `${c.level} · حوار ${c.lines.length} سطر`, en: `${c.level} · ${c.lines.length} lines` },
      href: `/conversations/${c.slug}/`,
      text: [c.title.ar, c.title.en, c.goal.ar, c.goal.en, ...c.lines.map((x) => `${x.en} ${x.ar}`), ...(c.phrases || []).map((p) => `${p.en} ${p.ar}`)].join(' '),
    });
  });

  READINGS.forEach((r) => {
    items.push({
      type: 'reading',
      title: r.title,
      sub: { ar: `${r.level} · ${r.minutes} دقايق`, en: `${r.level} · ${r.minutes} min` },
      href: `/reading/${r.slug}/`,
      text: [r.title.ar, r.title.en, ...r.text, ...(r.glossary || []).map((g) => `${g.w} ${g.ar}`)].join(' '),
    });
  });

  GRAMMAR.forEach((g) => {
    items.push({
      type: 'grammar',
      title: g.title,
      sub: { ar: `${g.level} · ${g.minutes} دقايق`, en: `${g.level} · ${g.minutes} min` },
      href: `/grammar/${g.slug}/`,
      text: [g.title.ar, g.title.en, g.idea.ar, g.idea.en, ...(g.rule || []).map((r) => `${r.ar} ${r.en || ''}`), ...(g.examples || []).map((e) => `${e.en} ${e.ar}`)].join(' '),
    });
  });

  TRAVEL.forEach((t) => {
    items.push({
      type: 'travel',
      title: t.title,
      sub: { ar: `${t.level} · سكربت سفر`, en: `${t.level} · travel script` },
      href: `/travel/${t.slug}/`,
      text: [t.title.ar, t.title.en, t.goal.ar, t.goal.en, ...t.steps.map((s) => `${s.say.en} ${s.say.ar} ${s.they.en} ${s.they.ar}`)].join(' '),
    });
  });

  INDEX = items.map((it) => ({ ...it, hay: norm(`${it.title.ar} ${it.title.en} ${it.text}`), titleHay: norm(`${it.title.ar} ${it.title.en}`) }));
  return INDEX;
}

export function searchAll(query, limit = 30) {
  const q = norm(query);
  if (!q || q.length < 2) return [];
  const tokens = q.split(' ').filter(Boolean);
  const index = buildIndex();
  const results = [];
  index.forEach((it) => {
    let score = 0;
    tokens.forEach((tk) => {
      if (it.titleHay.includes(tk)) score += 6;
      if (it.titleHay.startsWith(tk)) score += 4;
      const occurrences = it.hay.split(tk).length - 1;
      score += Math.min(occurrences, 4);
    });
    if (score > 0) results.push({ ...it, score });
  });
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

export function suggestions(limit = 8) {
  const picks = ['airport', 'meeting', 'present perfect', 'food', 'interview', 'pronunciation', 'travel', 'stress'];
  return picks.slice(0, limit);
}
