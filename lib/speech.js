// تقييم النطق: مقارنة اللي المتصفح سمعه بالجملة المطلوبة، كلمة بكلمة.
// المتصفح (Web Speech API) بيرجع نص، فبنقارن كلمات مع تسامح بسيط في الأخطاء الإملائية.

export function normalise(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function words(str) {
  const n = normalise(str);
  return n ? n.split(' ') : [];
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i += 1) {
    const row = [i];
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = row;
  }
  return prev[n];
}

export function similarity(a, b) {
  if (!a && !b) return 1;
  const longest = Math.max(a.length, b.length) || 1;
  return 1 - levenshtein(a, b) / longest;
}

/**
 * score(target, heard)
 * → { score: 0..100, words: [{word, ok, near, heard}], matched, total }
 * ok: مطابقة (≥ 0.82) — near: قريبة (≥ 0.6)
 */
export function score(target, heard) {
  const targetWords = words(target);
  const heardWords = words(heard);
  const used = new Array(heardWords.length).fill(false);
  const marks = targetWords.map((word) => {
    let best = -1;
    let bestSim = 0;
    heardWords.forEach((hw, i) => {
      if (used[i]) return;
      const sim = similarity(word, hw);
      if (sim > bestSim) {
        bestSim = sim;
        best = i;
      }
    });
    if (best >= 0 && bestSim >= 0.6) {
      used[best] = true;
      return { word, ok: bestSim >= 0.82, near: bestSim >= 0.6 && bestSim < 0.82, heard: heardWords[best], sim: bestSim };
    }
    return { word, ok: false, near: false, heard: '', sim: 0 };
  });

  const points = marks.reduce((n, m) => n + (m.ok ? 1 : m.near ? 0.55 : 0), 0);
  const pct = targetWords.length ? Math.round((points / targetWords.length) * 100) : 0;
  return {
    score: pct,
    words: marks,
    matched: marks.filter((m) => m.ok).length,
    total: targetWords.length,
    heard: String(heard || ''),
  };
}

export function verdict(pct) {
  if (pct >= 90) return { key: 'great', ar: 'نطق ممتاز — كأنك بتقرا من كتاب.', en: 'Excellent — that sounded clean.' };
  if (pct >= 75) return { key: 'good', ar: 'قريب جدًا. كلمة أو اتنين محتاجين شغل.', en: 'Close. One or two words need work.' };
  if (pct >= 50) return { key: 'ok', ar: 'المعنى وصل، بس في كلمات ضاعت. جرّب أهدى وأوضح.', en: 'Understandable, but some words were lost. Try slower.' };
  return { key: 'low', ar: 'المتصفح مسمعش الجملة كاملة. قرّب المايك واتكلم أوضح.', en: 'The browser did not catch the sentence. Move closer and speak clearly.' };
}

export function speechSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}
