'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { CONVERSATIONS, SITUATIONS } from '@/lib/conversations';
import LibraryTabs from './LibraryTabs';

export default function ConversationIndex() {
  const { pick } = useI18n();
  const [cat, setCat] = useState('all');
  const shown = cat === 'all' ? CONVERSATIONS : CONVERSATIONS.filter((c) => c.cat === cat);
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">{pick({ ar: 'المكتبة', en: 'Library' })}</span>
          <h1>{pick({ ar: 'محادثات بالمواقف', en: 'Conversations by situation' })}</h1>
          <p className="lead">{pick({ ar: `${CONVERSATIONS.length} حوار في ${SITUATIONS.length} موقف من حياتك اليومية. ترجمة سطر بسطر، جمل مهمة، ووضع تمثيل أدوار.`, en: `${CONVERSATIONS.length} dialogues across ${SITUATIONS.length} situations. Line-by-line translation, key phrases, and role-play.` })}</p>
          <LibraryTabs />
          <div className="filter-row" role="tablist" style={{ marginTop: '1.4rem' }}>
            <button type="button" role="tab" aria-selected={cat === 'all'} className={`chip-btn${cat === 'all' ? ' is-on' : ''}`} onClick={() => setCat('all')}>{pick({ ar: 'كل المواقف', en: 'All situations' })}</button>
            {SITUATIONS.map((s) => (
              <button key={s.key} type="button" role="tab" aria-selected={cat === s.key} className={`chip-btn${cat === s.key ? ' is-on' : ''}`} onClick={() => setCat(s.key)}>{pick(s)}</button>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tight">
        <div className="shell">
          <div className="topic-grid">
            {shown.map((c) => (
              <Link key={c.slug} href={`/conversations/${c.slug}/`} className="topic-card">
                <div className="meta"><span className="badge-lv">{c.level}</span><span>{pick(SITUATIONS.find((s) => s.key === c.cat) || { ar: '', en: '' })}</span></div>
                <h3>{pick(c.title)}</h3>
                <p>{pick(c.goal)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
