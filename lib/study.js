'use client';
// تتبع النشاط: دقايق الدراسة، الستريك، الهدف اليومي، وإتقان المهارات
// كله على الجهاز — مفيش سيرفر.

const STUDY_KEY = 'kallim:study';
const PROFILE_KEY = 'kallim:profile';
const EXAMS_KEY = 'kallim:exams';

export const SKILLS = ['grammar', 'vocabulary', 'reading', 'speaking'];

export function dayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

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
    window.dispatchEvent(new CustomEvent('kallim:study'));
  } catch (e) {}
}

export function readStudy() {
  const s = readJson(STUDY_KEY, {});
  return {
    days: s.days && typeof s.days === 'object' ? s.days : {},
    skills: s.skills && typeof s.skills === 'object' ? s.skills : {},
    goal: typeof s.goal === 'number' ? s.goal : 10,
  };
}

/** سجّل نشاط — minutes بالدقايق، correct/total للإتقان */
export function logStudy({ skill, minutes = 0, correct = 0, total = 0, kind = 'study' }) {
  const s = readStudy();
  const k = dayKey();
  const day = s.days[k] || { minutes: 0, lessons: 0, reviews: 0, pron: 0, exams: 0, questions: 0 };
  day.minutes = Math.round((day.minutes + minutes) * 10) / 10;
  if (kind === 'lesson') day.lessons += 1;
  if (kind === 'review') day.reviews += 1;
  if (kind === 'pron') day.pron += 1;
  if (kind === 'exam') day.exams += 1;
  if (total) day.questions = (day.questions || 0) + total;
  s.days[k] = day;

  if (skill && total) {
    const cur = s.skills[skill] || { correct: 0, total: 0 };
    s.skills[skill] = { correct: cur.correct + correct, total: cur.total + total };
  }
  writeJson(STUDY_KEY, s);
  return s;
}

export function setGoal(minutes) {
  const s = readStudy();
  s.goal = Math.max(5, Math.min(120, Math.round(minutes)));
  writeJson(STUDY_KEY, s);
  return s.goal;
}

export function todayStats() {
  const s = readStudy();
  const day = s.days[dayKey()] || { minutes: 0, lessons: 0, reviews: 0, pron: 0, exams: 0, questions: 0 };
  return { ...day, goal: s.goal, progress: Math.min(100, Math.round((day.minutes / s.goal) * 100)) };
}

/** آخر ٧ أيام، الأحدث في الآخر */
export function week() {
  const s = readStudy();
  const out = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = dayKey(d);
    const day = s.days[k] || { minutes: 0 };
    out.push({ key: k, label: ['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'][d.getDay()], minutes: day.minutes || 0, isToday: i === 0 });
  }
  return out;
}

export function streak() {
  const s = readStudy();
  let count = 0;
  const d = new Date();
  // لو النهارده فاضي، ابدأ من إمبارح عشان الستريك ميتكسرش قبل ما يدرس
  if (!(s.days[dayKey(d)] && s.days[dayKey(d)].minutes > 0)) d.setDate(d.getDate() - 1);
  for (let i = 0; i < 400; i += 1) {
    const day = s.days[dayKey(d)];
    if (day && day.minutes > 0) {
      count += 1;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  return count;
}

export function totalMinutes() {
  const s = readStudy();
  return Object.values(s.days).reduce((n, d) => n + (d.minutes || 0), 0);
}

export function mastery() {
  const s = readStudy();
  const out = {};
  SKILLS.forEach((k) => {
    const cur = s.skills[k] || { correct: 0, total: 0 };
    out[k] = { correct: cur.correct, total: cur.total, pct: cur.total ? Math.round((cur.correct / cur.total) * 100) : 0 };
  });
  return out;
}

/* ---------- الملف الشخصي (الاسم للشهادة) ---------- */
export function readProfile() {
  const p = readJson(PROFILE_KEY, {});
  return { name: typeof p.name === 'string' ? p.name : '', goal: p.goal };
}

export function saveName(name) {
  const p = readProfile();
  p.name = String(name || '').trim().slice(0, 60);
  writeJson(PROFILE_KEY, p);
  return p.name;
}

/* ---------- نتايج الامتحانات ---------- */
export function readExams() {
  const e = readJson(EXAMS_KEY, []);
  return Array.isArray(e) ? e : [];
}

export function saveExam(result) {
  const all = readExams();
  all.unshift({ ...result, at: Date.now() });
  writeJson(EXAMS_KEY, all.slice(0, 40));
  return all;
}

export function bestExam(levelId) {
  const mine = readExams().filter((e) => e.level === levelId);
  if (!mine.length) return null;
  return mine.reduce((best, e) => (e.pct > best.pct ? e : best), mine[0]);
}
