'use client';
import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { DECKS, ALL_WORDS } from '@/lib/vocab';
import { gradeCard, dueCards, readSrs } from '@/lib/progress';
import Speak from './Speak';

export default function VocabTrainer({ initialDeck }) {
  const { pick } = useI18n();
  const [deckId, setDeckId] = useState(initialDeck || null);
  const [queue, setQueue] = useState(null);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState(0);

  useEffect(() => {
    const ids = deckId ? (DECKS.find((d) => d.id === deckId) || { words: [] }).words.map((w, k) => `${deckId}-${k}`) : ALL_WORDS.map((w) => w.id);
    setQueue(dueCards(ids));
    setI(0);
    setFlipped(false);
    setSeen(0);
  }, [deckId]);

  const srs = typeof window !== 'undefined' ? readSrs() : {};
  const wordOf = (id) => ALL_WORDS.find((w) => w.id === id);
  const dueTotal = useMemo(() => {
    const ids = ALL_WORDS.map((w) => w.id);
    return dueCards(ids).length;
  }, [srs, seen]);

  if (!queue) return null;

  if (!deckId) {
    return (
      <div>
        <div className="quiz" style={{ marginBottom: '1.4rem' }}>
          <div className="quiz-head"><span>{pick({ ar: 'مستحق للمراجعة', en: 'Due for review' })}</span><span>{dueTotal}</span></div>
          <p className="muted small">{pick({ ar: 'البطاقات اللي مستحقة النهارده من كل الديكات. لو خلصت، ارجع بكرة.', en: 'Cards due today across all decks. Come back tomorrow when they are done.' })}</p>
          <div className="quiz-foot">
            <button type="button" className="btn btn-primary" onClick={() => { setDeckId('all'); }}>{pick({ ar: 'راجع المستحق', en: 'Review due cards' })}</button>
          </div>
        </div>
        <h3 style={{ marginBottom: '0.8rem' }}>{pick({ ar: 'الديكات', en: 'Decks' })}</h3>
        <div className="deck-grid">
          {DECKS.map((d) => (
            <div className="deck-card" key={d.id}>
              <h3>{pick(d.title)}</h3>
              <p className="meta">{d.words.length} {pick({ ar: 'كلمة', en: 'words' })} · {d.level}</p>
              <button type="button" className="btn btn-ghost" style={{ marginTop: '0.7rem' }} onClick={() => setDeckId(d.id)}>{pick({ ar: 'افتح الديك', en: 'Open deck' })}</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const activeDeck = deckId === 'all' ? null : DECKS.find((d) => d.id === deckId);
  const ids = activeDeck ? activeDeck.words.map((w, k) => `${activeDeck.id}-${k}`) : ALL_WORDS.map((w) => w.id);
  const list = queue.length ? queue : [];
  const card = list[i] ? wordOf(list[i]) : null;

  if (!card) {
    return (
      <div className="quiz">
        <p className="quiz-q">{pick({ ar: 'خلصت المراجعة النهارده ✔', en: 'Review finished for today ✔' })}</p>
        <p className="muted small">{pick({ ar: 'البطاقات اللي غلطت فيها هترجعلك بكرة، واللي عرفتها هتبعد.', en: 'Missed cards return tomorrow; known ones move further out.' })}</p>
        <div className="quiz-foot"><button type="button" className="btn btn-ghost" onClick={() => setDeckId(null)}>{pick({ ar: 'رجوع للديكات', en: 'Back to decks' })}</button></div>
      </div>
    );
  }

  const grade = (ok) => {
    gradeCard(card.id, ok);
    setSeen((s) => s + 1);
    setFlipped(false);
    setI(i + 1);
  };

  return (
    <div>
      <div className="quiz-head" style={{ marginBottom: '0.8rem' }}>
        <span>{activeDeck ? pick(activeDeck.title) : pick({ ar: 'كل الديكات', en: 'All decks' })}</span>
        <span>{i + 1} / {list.length}</span>
      </div>
      <div className="flash" onClick={() => setFlipped((f) => !f)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setFlipped((f) => !f); }}>
        <div className="word" dir="ltr">{card.w}</div>
        {flipped ? (
          <>
            <div className="back" style={{ fontSize: '1.05rem', color: 'var(--ink)' }}>{card.ar}</div>
            <div className="muted small" dir="ltr">{card.ex}</div>
            <div className="muted small">{card.exAr}</div>
          </>
        ) : (
          <div className="muted small">{pick({ ar: 'اضغط عشان تشوف المعنى', en: 'Tap to see the meaning' })}</div>
        )}
        <Speak text={card.w} label={pick({ ar: 'اسمع', en: 'Listen' })} />
      </div>
      <div className="quiz-foot">
        {!flipped ? (
          <button type="button" className="btn btn-dark" onClick={() => setFlipped(true)}>{pick({ ar: 'اقلب البطاقة', en: 'Flip card' })}</button>
        ) : (
          <>
            <button type="button" className="btn btn-primary" onClick={() => grade(true)}>{pick({ ar: 'عرفتها', en: 'I knew it' })}</button>
            <button type="button" className="btn btn-ghost" onClick={() => grade(false)}>{pick({ ar: 'نسيتها', en: 'I forgot' })}</button>
          </>
        )}
        <button type="button" className="btn btn-ghost" onClick={() => setDeckId(null)}>{pick({ ar: 'الديكات', en: 'Decks' })}</button>
      </div>
    </div>
  );
}
