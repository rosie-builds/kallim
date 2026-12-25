'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { DECKS, ALL_WORDS } from '@/lib/vocab';
import { queue, gradeCard, introduce, srsSummary, nextDue } from '@/lib/srs';
import { logStudy } from '@/lib/study';
import Speak from './Speak';

const GRADES = [
  { key: 'again', ar: 'تاني', en: 'Again', hint: '١٠ دقايق' },
  { key: 'hard', ar: 'صعب', en: 'Hard', hint: '+١ يوم' },
  { key: 'good', ar: 'عرفت', en: 'Good', hint: 'أطول' },
  { key: 'easy', ar: 'سهل', en: 'Easy', hint: 'أطول بكتير' },
];

function formatGap(ms) {
  if (ms == null) return '';
  if (ms <= 0) return 'دلوقتي';
  const mins = Math.round(ms / 60000);
  if (mins < 60) return `بعد ${mins} دقيقة`;
  const hours = Math.round(mins / 60);
  if (hours < 36) return `بعد ${hours} ساعة`;
  return `بعد ${Math.round(hours / 24)} يوم`;
}

export default function ReviewSession() {
  const { pick } = useI18n();
  const [deckId, setDeckId] = useState('all');
  const [mode, setMode] = useState('summary'); // summary | session | done
  const [ids, setIds] = useState([]);
  const [session, setSession] = useState([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [stats, setStats] = useState({ again: 0, hard: 0, good: 0, easy: 0 });
  const [summary, setSummary] = useState({ dueNow: 0, learning: 0, mature: 0, unseen: 0, total: 0 });
  const [later, setLater] = useState([]);
  const startedAt = useRef(Date.now());

  const deckIds = useMemo(() => {
    const decks = deckId === 'all' ? DECKS : DECKS.filter((d) => d.id === deckId);
    return decks.flatMap((d) => d.words.map((_, i) => `${d.id}-${i}`));
  }, [deckId]);

  useEffect(() => {
    setIds(deckIds);
    setSummary(srsSummary(deckIds));
    const q = queue(deckIds);
    setLater(q.later.slice(0, 3));
  }, [deckIds]);

  const refresh = () => {
    setSummary(srsSummary(ids));
    setLater(queue(ids).later.slice(0, 3));
  };

  const wordOf = (id) => ALL_WORDS.find((w) => w.id === id);

  const start = (kind) => {
    let list = [];
    if (kind === 'due') {
      list = queue(ids).due.map((x) => x.id);
    } else if (kind === 'new') {
      const fresh = queue(ids).fresh.slice(0, 10).map((x) => x.id);
      fresh.forEach((id) => introduce(id));
      list = fresh;
    } else {
      list = queue(ids).due.map((x) => x.id).concat(queue(ids).fresh.slice(0, 5).map((x) => x.id));
    }
    if (!list.length) return;
    startedAt.current = Date.now();
    setSession(list);
    setIdx(0);
    setRevealed(false);
    setStats({ again: 0, hard: 0, good: 0, easy: 0 });
    setMode('session');
  };

  const grade = (g) => {
    const id = session[idx];
    gradeCard(id, g);
    setStats((s) => ({ ...s, [g]: s[g] + 1 }));
    if (idx + 1 >= session.length) {
      const minutes = Math.max(1, Math.round((Date.now() - startedAt.current) / 60000));
      logStudy({ skill: 'vocabulary', minutes, correct: session.length - stats.again, total: session.length, kind: 'review' });
      setMode('done');
      refresh();
    } else {
      setIdx(idx + 1);
      setRevealed(false);
    }
  };

  const card = session.length ? wordOf(session[idx]) : null;
  const deckOf = (id) => DECKS.find((d) => d.id === (id || '').split('-')[0]);

  if (mode === 'session' && card) {
    return (
      <div className="review-session">
        <div className="review-progress">
          <div className="review-bar"><span style={{ width: `${((idx) / session.length) * 100}%` }} /></div>
          <span className="review-count">{idx + 1} / {session.length}</span>
        </div>

        <div className="review-card" role="group" aria-label={pick({ ar: 'بطاقة مراجعة', en: 'Review card' })}>
          <span className="badge-lv">{pick(deckOf(card.deck).title)} · {deckOf(card.deck).level}</span>
          <p className="review-word" dir="ltr">{card.w}</p>
          <Speak text={card.w} label={pick({ ar: 'اسمع', en: 'Listen' })} />
          {revealed ? (
            <div className="review-back">
              <p className="review-meaning">{card.ar}</p>
              <p className="review-ex" dir="ltr">{card.ex}</p>
              <p className="review-ex-ar">{card.exAr}</p>
            </div>
          ) : (
            <button type="button" className="btn btn-dark" onClick={() => setRevealed(true)}>
              {pick({ ar: 'اقلب البطاقة', en: 'Show the answer' })}
            </button>
          )}
        </div>

        {revealed ? (
          <div className="grade-grid">
            {GRADES.map((g) => (
              <button key={g.key} type="button" className={`grade-btn grade-${g.key}`} onClick={() => grade(g.key)}>
                <strong>{pick(g)}</strong>
                <small>{g.hint}</small>
              </button>
            ))}
          </div>
        ) : (
          <div className="quiz-foot">
            <button type="button" className="btn btn-ghost" onClick={() => setMode('summary')}>
              {pick({ ar: 'خروج', en: 'Exit' })}
            </button>
          </div>
        )}
      </div>
    );
  }

  if (mode === 'done') {
    const total = Object.values(stats).reduce((a, b) => a + b, 0);
    const known = stats.good + stats.easy;
    const nd = nextDue(ids);
    return (
      <div className="review-done">
        <div className="done-ring" style={{ '--pct': total ? Math.round((known / total) * 100) : 0 }}>
          <span>{total ? Math.round((known / total) * 100) : 0}%</span>
        </div>
        <h3>{pick({ ar: 'خلصت الجلسة', en: 'Session complete' })}</h3>
        <p className="muted">
          {pick({ ar: `راجعت ${total} بطاقة · ${known} عرفتهم`, en: `Reviewed ${total} cards · ${known} known` })}
        </p>
        <ul className="review-stats">
          {GRADES.map((g) => (
            <li key={g.key}><span>{pick(g)}</span><strong>{stats[g.key]}</strong></li>
          ))}
        </ul>
        <p className="tiny-note">
          {nd ? `${pick({ ar: 'أقرب بطاقة هترجع', en: 'Next card returns' })} ${formatGap(nd - Date.now())}` : pick({ ar: 'مفيش بطاقات قادمة دلوقتي.', en: 'Nothing scheduled right now.' })}
        </p>
        <div className="quiz-foot">
          <button type="button" className="btn btn-primary" onClick={() => start('due')} disabled={!summary.dueNow}>
            {pick({ ar: 'مراجعة المستحق', en: 'Review due' })}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setMode('summary')}>
            {pick({ ar: 'رجوع', en: 'Back' })}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="review-summary">
      <div className="review-hero">
        <div>
          <p className="review-big">{summary.dueNow}</p>
          <p className="muted small">{pick({ ar: 'بطاقة مستحقة النهاردة', en: 'cards due today' })}</p>
        </div>
        <div className="review-mini-stats">
          <span><strong>{summary.learning}</strong> {pick({ ar: 'في التعلم', en: 'learning' })}</span>
          <span><strong>{summary.mature}</strong> {pick({ ar: 'مترسخة', en: 'mature' })}</span>
          <span><strong>{summary.unseen}</strong> {pick({ ar: 'لسه جديدة', en: 'new' })}</span>
        </div>
      </div>

      <div className="review-cta">
        <button type="button" className="btn btn-primary btn-lg" onClick={() => start('due')} disabled={!summary.dueNow}>
          {pick({ ar: 'ابدأ المراجعة', en: 'Start review' })}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => start('new')} disabled={!summary.unseen}>
          {pick({ ar: '١٠ كلمات جديدة', en: '10 new words' })}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => start('mix')} disabled={!summary.dueNow && !summary.unseen}>
          {pick({ ar: 'مزيج', en: 'Mix' })}
        </button>
      </div>

      {later.length > 0 && (
        <div className="review-later">
          <h4>{pick({ ar: 'هترجع بعدين', en: 'Coming back later' })}</h4>
          <ul>
            {later.map(({ id, card: c }) => {
              const w = wordOf(id);
              return (
                <li key={id}>
                  <span dir="ltr">{w ? w.w : id}</span>
                  <small>{formatGap(c.due - Date.now())}</small>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="deck-filter">
        <label htmlFor="deck-select" className="tiny-note" style={{ margin: 0 }}>{pick({ ar: 'فلتر الديك', en: 'Deck' })}</label>
        <select id="deck-select" value={deckId} onChange={(e) => setDeckId(e.target.value)}>
          <option value="all">{pick({ ar: 'كل الديكات', en: 'All decks' })}</option>
          {DECKS.map((d) => (
            <option key={d.id} value={d.id}>{pick(d.title)}</option>
          ))}
        </select>
      </div>

      <p className="tiny-note">
        {pick({
          ar: 'المراجعة بتتخزن على جهازك: البطاقة اللي تغلط فيها ترجع بعد ١٠ دقايق، واللي تعرفها المسافة بتزيد (يوم، ٣ أيام، أسبوع…).',
          en: 'Stored on your device: missed cards return in 10 minutes, known ones move out (1 day, 3 days, a week…).',
        })}{' '}
        <Link href="/vocabulary/">{pick({ ar: 'كل الديكات', en: 'All decks' })}</Link>
      </p>
    </div>
  );
}
