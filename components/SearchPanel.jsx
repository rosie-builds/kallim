'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { searchAll, TYPES, buildIndex } from '@/lib/search';

export default function SearchPanel({ initialQuery = '' }) {
  const { pick } = useI18n();
  const [q, setQ] = useState(initialQuery);
  const [type, setType] = useState('all');
  const [ready, setReady] = useState(false);

  useEffect(() => { buildIndex(); setReady(true); }, []);

  const results = useMemo(() => (ready ? searchAll(q, 60) : []), [q, ready]);
  const filtered = type === 'all' ? results : results.filter((r) => r.type === type);
  const counts = useMemo(() => {
    const out = { all: results.length };
    results.forEach((r) => { out[r.type] = (out[r.type] || 0) + 1; });
    return out;
  }, [results]);

  const quick = ['airport', 'meeting', 'present perfect', 'food', 'interview', 'air conditioning'];

  return (
    <div className="search-panel">
      <div className="search-box">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={pick({ ar: 'دوّر على درس، كلمة، محادثة، أو قطعة قراءة…', en: 'Search lessons, words, conversations, readings…' })}
          aria-label={pick({ ar: 'بحث', en: 'Search' })}
          autoFocus
        />
        {q && (
          <button type="button" className="search-clear" onClick={() => setQ('')} aria-label={pick({ ar: 'امسح', en: 'Clear' })}>×</button>
        )}
      </div>

      {!q && (
        <div className="search-quick">
          <span className="tiny-note" style={{ margin: 0 }}>{pick({ ar: 'جرّب:', en: 'Try:' })}</span>
          {quick.map((k) => (
            <button key={k} type="button" className="chip" onClick={() => setQ(k)} dir="ltr">{k}</button>
          ))}
        </div>
      )}

      {q && (
        <div className="search-types">
          {['all', 'lesson', 'vocab', 'conversation', 'reading', 'grammar', 'travel'].map((t) => {
            const label = t === 'all' ? { ar: 'الكل', en: 'All' } : TYPES[t];
            const n = t === 'all' ? counts.all || 0 : counts[t] || 0;
            if (t !== 'all' && !n) return null;
            return (
              <button key={t} type="button" className={`chip${type === t ? ' is-on' : ''}`} onClick={() => setType(t)}>
                {pick(label)} <span className="chip-n">{n}</span>
              </button>
            );
          })}
        </div>
      )}

      {q && filtered.length === 0 && (
        <p className="search-empty">
          {pick({ ar: 'مفيش نتايج. جرّب كلمة أقصر أو بالإنجليزي.', en: 'No results. Try a shorter word, or search in English.' })}
        </p>
      )}

      <ul className="search-results">
        {filtered.map((r) => (
          <li key={`${r.type}-${r.href}-${r.title.en}`}>
            <Link href={r.href} className="search-hit">
              <span className={`hit-type hit-${r.type}`}>{pick(TYPES[r.type])}</span>
              <span className="hit-body">
                <strong>{pick(r.title)}</strong>
                <small>{pick(r.sub)}</small>
              </span>
              <span className="hit-arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
