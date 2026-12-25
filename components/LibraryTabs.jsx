'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n';

const TABS = [
  { href: '/grammar/', ar: 'القواعد', en: 'Grammar' },
  { href: '/conversations/', ar: 'المحادثات', en: 'Conversations' },
  { href: '/reading/', ar: 'القراءة', en: 'Reading' },
  { href: '/vocabulary/', ar: 'المفردات', en: 'Vocabulary' },
  { href: '/review/', ar: 'المراجعة', en: 'Review' },
  { href: '/exam/', ar: 'الامتحان', en: 'Exam' },
  { href: '/pronunciation/', ar: 'النطق', en: 'Pronunciation' },
  { href: '/drill/', ar: 'تدريب اليوم', en: 'Daily drill' },
];

export default function LibraryTabs() {
  const { pick } = useI18n();
  const path = usePathname() || '/';
  return (
    <div className="lib-tabs" role="navigation" aria-label={pick({ ar: 'أقسام المكتبة', en: 'Library sections' })}>
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} className={`lib-tab${path.startsWith(t.href.replace(/\/$/, '')) ? ' is-on' : ''}`}>
          {pick({ ar: t.ar, en: t.en })}
        </Link>
      ))}
    </div>
  );
}
