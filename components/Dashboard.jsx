'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { ALL_LESSONS, LEVELS, getLevel, lessonsOfLevel } from '@/lib/curriculum';
import { readProgress, readLevel } from '@/lib/progress';
import { todayStats, week, streak, totalMinutes, mastery, setGoal, readExams, readProfile, saveName, SKILLS } from '@/lib/study';
import { srsSummary } from '@/lib/srs';
import { ALL_WORDS } from '@/lib/vocab';

const SKILL_LABEL = {
  grammar: { ar: 'القواعد', en: 'Grammar' },
  vocabulary: { ar: 'المفردات', en: 'Vocabulary' },
  reading: { ar: 'القراءة', en: 'Reading' },
  speaking: { ar: 'الكلام والنطق', en: 'Speaking' },
};

export default function Dashboard() {
  const { pick } = useI18n();
  const [data, setData] = useState(null);
  const [name, setName] = useState('');
  const [installable, setInstallable] = useState(false);

  const load = () => {
    const prog = readProgress();
    const level = readLevel();
    const exams = readExams();
    const due = srsSummary(ALL_WORDS.map((w) => w.id));
    const doneCount = Object.keys(prog.done).length;
    const inLevel = level ? lessonsOfLevel(level) : [];
    const next = inLevel.find((l) => !prog.done[l.slug]) || ALL_LESSONS.find((l) => !prog.done[l.slug]) || null;
    setData({
      today: todayStats(),
      week: week(),
      streak: streak(),
      total: totalMinutes(),
      skills: mastery(),
      due,
      doneCount,
      next,
      level,
      exams,
    });
    setName(readProfile().name || '');
  };

  useEffect(() => {
    load();
    const on = () => load();
    window.addEventListener('kallim:study', on);
    window.addEventListener('kallim:progress', on);
    window.addEventListener('kallim:srs', on);
    return () => {
      window.removeEventListener('kallim:study', on);
      window.removeEventListener('kallim:progress', on);
      window.removeEventListener('kallim:srs', on);
    };
  }, []);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      window.__kallimInstall = e;
      setInstallable(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (!data) return null;
  const { today, week: weekData, streak: st, total, skills, due, doneCount, next } = data;
  const maxMin = Math.max(10, ...weekData.map((d) => d.minutes));
  const passed = data.exams.filter((e) => e.passed);
  const bestByLevel = LEVELS.map((l) => {
    const mine = data.exams.filter((e) => e.level === l.id);
    const best = mine.length ? mine.reduce((a, b) => (b.pct > a.pct ? b : a), mine[0]) : null;
    return { level: l, best };
  });
  const certReady = bestByLevel.filter((b) => b.best && b.best.passed).length;
  const nextLevel = data.level ? getLevel(data.level) : null;

  return (
    <div className="dash">
      <div className="dash-top">
        <div className="dash-hello">
          <label className="field field-inline">
            <span>{pick({ ar: 'اسمك', en: 'Your name' })}</span>
            <input
              value={name}
              placeholder={pick({ ar: 'اكتب اسمك للشهادة', en: 'Your name for the certificate' })}
              onChange={(e) => { setName(e.target.value); saveName(e.target.value); }}
              maxLength={60}
            />
          </label>
          <p className="tiny-note">
            {nextLevel ? `${pick({ ar: 'مستواك', en: 'Your level' })}: ${nextLevel.cefr} · ${pick(nextLevel.name)}` : pick({ ar: 'لسه محددتش مستواك', en: 'No level set yet' })}
          </p>
          <p className="local-note">
            {pick({
              ar: 'تقدمك محفوظ في المتصفح ده بس — لو مسحت بيانات المتصفح أو فتحت من جهاز تاني هيبدأ من الأول.',
              en: 'Your progress is saved in this browser only — clear your browser data or open the site on another device and it starts from the beginning.',
            })}
          </p>
        </div>
        <div className="streak-card">
          <span className="streak-flame" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M12 3c3.2 3.4 1.4 5.2 2.8 6.6C16.3 11 18 9.7 18 7.4c1.4 1.9 2 3.7 2 5.4A8 8 0 016 13c0-3.4 2.2-5.6 4-7.6.6 1.6 1.2 2.4 2 2.6C12.6 6.4 12 4.6 12 3z" fill="currentColor" />
            </svg>
          </span>
          <div>
            <strong>{st}</strong>
            <small>{pick({ ar: 'يوم متتالي', en: 'day streak' })}</small>
          </div>
        </div>
      </div>

      <div className="dash-grid">
        <section className="dash-card goal-card">
          <h3>{pick({ ar: 'هدف النهاردة', en: "Today's goal" })}</h3>
          <div className="goal-ring" style={{ '--pct': today.progress }}>
            <span>{today.minutes}<small>/{today.goal}′</small></span>
          </div>
          <div className="goal-controls">
            <label htmlFor="goal" className="tiny-note" style={{ margin: 0 }}>{pick({ ar: 'الهدف اليومي (دقايق)', en: 'Daily goal (minutes)' })}</label>
            <input
              id="goal"
              type="range"
              min="5"
              max="60"
              step="5"
              value={today.goal}
              onChange={(e) => { setGoal(Number(e.target.value)); load(); }}
            />
          </div>
          <p className="tiny-note">
            {today.progress >= 100
              ? pick({ ar: 'خلصت هدف النهاردة ✔', en: 'Goal hit for today ✔' })
              : `${pick({ ar: 'فاضل', en: 'Left' })} ${Math.max(0, today.goal - today.minutes)} ${pick({ ar: 'دقيقة', en: 'min' })}`}
          </p>
        </section>

        <section className="dash-card week-card">
          <h3>{pick({ ar: 'آخر ٧ أيام', en: 'Last 7 days' })}</h3>
          <div className="week-bars">
            {weekData.map((d) => (
              <div key={d.key} className={`week-bar${d.isToday ? ' is-today' : ''}`}>
                <span className="week-fill" style={{ height: `${Math.max(4, (d.minutes / maxMin) * 100)}%` }} />
                <small>{d.label}</small>
              </div>
            ))}
          </div>
          <p className="tiny-note">{pick({ ar: 'إجمالي', en: 'Total' })} {Math.round(total)} {pick({ ar: 'دقيقة دراسة', en: 'minutes studied' })}</p>
        </section>

        <section className="dash-card next-card">
          <h3>{pick({ ar: 'الدرس اللي بعده', en: 'Next lesson' })}</h3>
          {next ? (
            <>
              <span className="badge-lv">{next.cefr} · {pick(next.moduleTitle)}</span>
              <p className="next-title">{pick(next.title)}</p>
              <p className="muted small">{pick(next.goal)}</p>
              <Link className="btn btn-primary" href={`/lessons/${next.slug}/`}>
                {pick({ ar: 'افتح الدرس', en: 'Open lesson' })} · {next.minutes}′
              </Link>
            </>
          ) : (
            <p className="muted small">{pick({ ar: 'خلصت كل الدروس. جرّب امتحان مستوى أعلى.', en: 'You finished every lesson. Try the next level exam.' })}</p>
          )}
          <p className="tiny-note">{pick({ ar: 'دروس مكتملة', en: 'Lessons done' })}: {doneCount} / {ALL_LESSONS.length}</p>
        </section>

        <section className="dash-card mastery-card">
          <h3>{pick({ ar: 'إتقان المهارات', en: 'Skill mastery' })}</h3>
          <div className="skill-bars">
            {SKILLS.map((s) => {
              const v = skills[s] || { pct: 0, total: 0 };
              return (
                <div key={s} className="skill-bar">
                  <span className="skill-name">{pick(SKILL_LABEL[s])}</span>
                  <span className="skill-track"><span style={{ width: `${v.pct}%` }} data-level={v.pct >= 70 ? 'ok' : v.pct >= 40 ? 'mid' : 'low'} /></span>
                  <span className="skill-pct">{v.pct}%</span>
                </div>
              );
            })}
          </div>
          <p className="tiny-note">{pick({ ar: 'الإتقان بيتحسب من إجاباتك في التمارين والامتحانات.', en: 'Mastery comes from your answers in exercises and exams.' })}</p>
        </section>

        <section className="dash-card review-card-sm">
          <h3>{pick({ ar: 'المراجعة', en: 'Review' })}</h3>
          <p className="dash-big">{due.dueNow}</p>
          <p className="muted small">{pick({ ar: 'بطاقة مستحقة دلوقتي', en: 'cards due now' })}</p>
          <div className="dash-actions">
            <Link className="btn btn-primary" href="/review/">{pick({ ar: 'راجع', en: 'Review' })}</Link>
            <Link className="btn btn-ghost" href="/pronunciation/">{pick({ ar: 'نطق', en: 'Speak' })}</Link>
          </div>
        </section>

        <section className="dash-card exam-card-sm">
          <h3>{pick({ ar: 'الامتحانات', en: 'Exams' })}</h3>
          <ul className="level-score-list">
            {bestByLevel.map(({ level: l, best }) => (
              <li key={l.id}>
                <Link href={`/exam/${l.id}/`}>{l.cefr}</Link>
                <span>{best ? `${best.pct}%${best.passed ? ' ✓' : ''}` : pick({ ar: 'لسه', en: '—' })}</span>
              </li>
            ))}
          </ul>
          <p className="tiny-note">{passed.length ? `${pick({ ar: 'شهادات متاحة', en: 'certificates ready' })}: ${certReady}` : pick({ ar: 'انجح في امتحان مستوى عشان تفتح الشهادة.', en: 'Pass a level exam to unlock a certificate.' })}</p>
          <Link className="btn btn-outline" href="/certificate/">{pick({ ar: 'الشهادة', en: 'Certificate' })}</Link>
        </section>
      </div>

      <div className="dash-foot">
        <Link className="btn btn-dark" href="/placement/">{pick({ ar: 'حدد مستواك من جديد', en: 'Re-take the placement test' })}</Link>
        {installable && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={async () => {
              const ev = window.__kallimInstall;
              if (!ev) return;
              ev.prompt();
              setInstallable(false);
            }}
          >
            {pick({ ar: 'ثبّت كلّم على جهازك', en: 'Install Kallim' })}
          </button>
        )}
        <Link className="btn btn-ghost" href="/search/">{pick({ ar: 'دوّر في المحتوى', en: 'Search everything' })}</Link>
      </div>
    </div>
  );
}
