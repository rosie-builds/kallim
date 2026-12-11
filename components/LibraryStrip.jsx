'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { GRAMMAR } from '@/lib/grammar';
import { CONVERSATIONS } from '@/lib/conversations';
import { READINGS } from '@/lib/reading';
import { TOTAL_WORDS } from '@/lib/vocab';
import { TRAVEL } from '@/lib/travel';
import Reveal from './Reveal';

const ITEMS = [
  { href: '/grammar/', n: GRAMMAR.length, ar: 'موضوع قواعد', en: 'grammar topics', bodyAr: 'قاعدة وجدول وكلمات دالة وأخطاء العرب وتمارين بشرح.', bodyEn: 'Rule, table, signal words, Arabic-speaker mistakes and explained drills.' },
  { href: '/conversations/', n: CONVERSATIONS.length, ar: 'محادثة', en: 'dialogues', bodyAr: 'ترجمة سطر بسطر وتمثيل أدوار.', bodyEn: 'Line-by-line translation and role-play.' },
  { href: '/reading/', n: READINGS.length, ar: 'قطعة قراءة', en: 'reading passages', bodyAr: 'مسرد وأسئلة فهم بشرح عربي.', bodyEn: 'Glossary and comprehension questions in Arabic.' },
  { href: '/vocabulary/', n: TOTAL_WORDS, ar: 'كلمة', en: 'words', bodyAr: 'بطاقات بمراجعة متباعدة.', bodyEn: 'Flashcards with spaced repetition.' },
  { href: '/travel/', n: TRAVEL.length, ar: 'سكربت سفر', en: 'travel scripts', bodyAr: 'إنت بتقول إيه وهما هيسألوك إيه.', bodyEn: 'What you say and what they ask back.' },
];

export default function LibraryStrip() {
  const { pick } = useI18n();
  return (
    <section className="section">
      <div className="shell">
        <Reveal>
          <span className="eyebrow">{pick({ ar: 'مكتبة التدريب', en: 'Practice library' })}</span>
          <h2 className="section-title">{pick({ ar: 'مش مسار واحد — مكتبة كاملة', en: 'Not one path: a whole library' })}</h2>
          <p className="section-sub">{pick({ ar: 'القواعد والمحادثات والقراءة والمفردات والسفر، كلها مربوطة بخطة الـ ٣٠ يوم.', en: 'Grammar, conversations, reading, vocabulary and travel, all wired into the 30-day plan.' })}</p>
        </Reveal>
        <div className="topic-grid">
          {ITEMS.map((it, i) => (
            <Reveal key={it.href} delay={i * 0.04}>
              <Link href={it.href} className="topic-card">
                <div className="meta"><span className="badge-lv">{it.n}</span><span>{pick({ ar: it.ar, en: it.en })}</span></div>
                <h3>{pick({ ar: it.ar, en: it.en })}</h3>
                <p>{pick({ ar: it.bodyAr, en: it.bodyEn })}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="section-cta">
          <Link href="/library/" className="btn btn-outline">{pick({ ar: 'افتح المكتبة', en: 'Open the library' })}</Link>
        </div>
      </div>
    </section>
  );
}
