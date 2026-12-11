'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { TRAVEL } from '@/lib/travel';
import LibraryTabs from './LibraryTabs';

export default function TravelIndex() {
  const { pick } = useI18n();
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">{pick({ ar: 'السفر', en: 'Travel' })}</span>
          <h1>{pick({ ar: 'لما تسافر: سكربتات جاهزة', en: 'Travel English: ready scripts' })}</h1>
          <p className="lead">{pick({ ar: `${TRAVEL.length} موقف من أول المطار لحد الطارئ. كل سكربت: إنت بتقول إيه، هما هيسألوك إيه، والردود المحتملة، وجمل مهمة، ووضع تمثيل يخبّي سطورك.`, en: `${TRAVEL.length} situations from the airport to an emergency. Each: what you say, what they ask back, likely answers, key phrases, and a role-play that hides your lines.` })}</p>
          <LibraryTabs />
        </div>
      </section>
      <section className="section section-tight">
        <div className="shell">
          <div className="topic-grid">
            {TRAVEL.map((t) => (
              <Link key={t.slug} href={`/travel/${t.slug}/`} className="topic-card">
                <div className="meta"><span className="badge-lv">{t.level}</span><span>{t.steps.length} {pick({ ar: 'خطوة', en: 'steps' })}</span></div>
                <h3>{pick(t.title)}</h3>
                <p>{pick(t.goal)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
