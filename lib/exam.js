// بناء امتحان تجريبي لكل مستوى من محتوى المنصة نفسه
import { GRAMMAR } from './grammar';
import { READINGS } from './reading';
import { DECKS } from './vocab';
import { lessonsOfLevel } from './curriculum';

export const LEVEL_CEFR = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1' };
export const EXAM_MINUTES = 15;

export const SKILL_LABEL = {
  grammar: { ar: 'القواعد', en: 'Grammar' },
  vocabulary: { ar: 'المفردات', en: 'Vocabulary' },
  reading: { ar: 'القراءة', en: 'Reading' },
  usage: { ar: 'الاستخدام', en: 'Usage' },
};

function mulberry32(a) {
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rnd) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function fromGrammar(cefr, rnd, n) {
  const topics = GRAMMAR.filter((g) => g.level === cefr);
  const pool = [];
  topics.forEach((topic) => {
    (topic.exercises || []).forEach((ex, idx) => {
      if (ex.type !== 'mcq' || !ex.opts || ex.opts.length < 2) return;
      pool.push({
        id: `g-${topic.slug}-${idx}`,
        skill: 'grammar',
        prompt: { ar: ex.q, en: ex.q },
        options: ex.opts,
        answer: ex.a,
        explain: { ar: ex.why || '', en: ex.whyEn || ex.why || '' },
        from: { ar: topic.title.ar, en: topic.title.en },
        href: `/grammar/${topic.slug}/`,
      });
    });
  });
  return shuffle(pool, rnd).slice(0, n);
}

function fromVocabulary(cefr, rnd, n) {
  const decks = DECKS.filter((d) => d.level === cefr);
  const source = decks.length ? decks : DECKS;
  const out = [];
  source.forEach((deck) => {
    deck.words.forEach((w, i) => {
      const others = deck.words.filter((x) => x.ar !== w.ar);
      if (others.length < 3) return;
      const wrong = shuffle(others, rnd).slice(0, 3).map((x) => x.ar);
      const options = shuffle([w.ar, ...wrong], rnd);
      out.push({
        id: `v-${deck.id}-${i}`,
        skill: 'vocabulary',
        prompt: { ar: `إيه معنى «${w.w}»؟`, en: `What does “${w.w}” mean?` },
        options,
        answer: options.indexOf(w.ar),
        explain: { ar: `${w.w} = ${w.ar}. مثال: ${w.ex} — ${w.exAr}`, en: `${w.w} = ${w.ar}. Example: ${w.ex}` },
        from: { ar: deck.title.ar, en: deck.title.en },
        href: '/vocabulary/',
      });
    });
  });
  return shuffle(out, rnd).slice(0, n);
}

function fromReading(cefr, rnd, n) {
  const order = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const near = [cefr, order[Math.max(0, order.indexOf(cefr) - 1)], order[Math.min(4, order.indexOf(cefr) + 1)]];
  const pool = [];
  READINGS.filter((r) => near.includes(r.level)).forEach((r) => {
    (r.questions || []).forEach((q, idx) => {
      if (!q.opts || typeof q.a !== 'number') return;
      pool.push({
        id: `r-${r.slug}-${idx}`,
        skill: 'reading',
        prompt: q.q,
        options: q.opts,
        answer: q.a,
        explain: { ar: (q.why && q.why.ar) || '', en: (q.why && (q.why.en || q.why.ar)) || '' },
        from: { ar: r.title.ar, en: r.title.en },
        href: `/reading/${r.slug}/`,
      });
    });
  });
  return shuffle(pool, rnd).slice(0, n);
}

function fromLessons(levelId, rnd, n) {
  const pool = [];
  lessonsOfLevel(levelId).forEach((lesson) => {
    const ex = lesson.exercise;
    if (!ex) return;
    if (ex.type === 'mcq' && ex.options) {
      pool.push({
        id: `l-${lesson.slug}`,
        skill: 'usage',
        prompt: ex.prompt,
        options: ex.options,
        answer: ex.answer,
        explain: ex.explain,
        from: lesson.title,
        href: `/lessons/${lesson.slug}/`,
      });
    }
  });
  return shuffle(pool, rnd).slice(0, n);
}

export function buildExam(levelId, seed = Date.now()) {
  const cefr = LEVEL_CEFR[levelId] || 'A1';
  const rnd = mulberry32(seed % 2147483647);
  const questions = [
    ...fromGrammar(cefr, rnd, 5),
    ...fromVocabulary(cefr, rnd, 4),
    ...fromReading(cefr, rnd, 3),
    ...fromLessons(levelId, rnd, 3),
  ];
  // رتّب بحيث المهارات تتوزع مش تتكدس
  return {
    level: levelId,
    cefr,
    minutes: EXAM_MINUTES,
    seed,
    questions: shuffle(questions, rnd).map((q, i) => ({ ...q, n: i + 1 })),
  };
}

export function gradeExam(exam, answers) {
  const bySkill = {};
  let correct = 0;
  const wrong = [];
  exam.questions.forEach((q) => {
    const ok = answers[q.id] === q.answer;
    if (ok) correct += 1;
    else wrong.push({ ...q, picked: typeof answers[q.id] === 'number' ? answers[q.id] : null });
    const cur = bySkill[q.skill] || { correct: 0, total: 0 };
    cur.total += 1;
    if (ok) cur.correct += 1;
    bySkill[q.skill] = cur;
  });
  const total = exam.questions.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return {
    level: exam.level,
    cefr: exam.cefr,
    correct,
    total,
    pct,
    passed: pct >= 70,
    bySkill,
    wrong,
    at: Date.now(),
  };
}
