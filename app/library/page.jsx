import Link from 'next/link';
import { GRAMMAR, TOTAL_GRAMMAR_EXERCISES } from '@/lib/grammar';
import { CONVERSATIONS, SITUATIONS } from '@/lib/conversations';
import { READINGS, TOTAL_READING_QUESTIONS } from '@/lib/reading';
import { TOTAL_WORDS, DECKS } from '@/lib/vocab';
import { SOUNDS } from '@/lib/pronunciation';
import { TRAVEL } from '@/lib/travel';

export const metadata = { title: 'المكتبة — كلّم' };

const CARDS = [
  { href: '/review/', ar: 'مراجعة المفردات', en: 'Vocabulary review', sub: 'طابور متباعد', body: 'البطاقة اللي تغلط فيها ترجع بعد ١٠ دقايق، واللي تعرفها المسافة بتزيد — الطابور بيتخزن على جهازك.' },
  { href: '/exam/', ar: 'امتحان المستوى', en: 'Level exam', sub: '١٥ دقيقة · ٥ مستويات', body: 'امتحان مؤقت بيتبني من محتوى المستوى، بنتيجة لكل مهارة ومراجعة لكل غلطة.' },
  { href: '/grammar/', ar: 'القواعد', en: 'Grammar', sub: `${GRAMMAR.length} موضوع · ${TOTAL_GRAMMAR_EXERCISES} تمرين`, body: 'كل موضوع: الفكرة، القاعدة، جدول، أمثلة، الكلمات الدالة، أخطاء العرب، وتمارين بشرح عربي.' },
  { href: '/conversations/', ar: 'المحادثات', en: 'Conversations', sub: `${CONVERSATIONS.length} حوار · ${SITUATIONS.length} موقف`, body: 'ترجمة سطر بسطر، جمل مهمة، ووضع تمثيل أدوار عشان تتكلم إنت.' },
  { href: '/reading/', ar: 'القراءة', en: 'Reading', sub: `${READINGS.length} قطعة · ${TOTAL_READING_QUESTIONS} سؤال`, body: 'قطع متدرجة بمسرد كلمات وأسئلة فهم (فكرة، تفصيل، استنتاج، معنى) وشرح عربي.' },
  { href: '/vocabulary/', ar: 'المفردات', en: 'Vocabulary', sub: `${TOTAL_WORDS} كلمة · ${DECKS.length} ديك`, body: 'بطاقات بمراجعة متباعدة، والغلط بيرجعلك بسرعة.' },
  { href: '/pronunciation/', ar: 'النطق', en: 'Pronunciation', sub: `${SOUNDS.length} صوت`, body: 'الأصوات اللي العربي بيلخبطها، أزواج للمقارنة، النبرة والربط، وصوت من المتصفح.' },
  { href: '/travel/', ar: 'لما تسافر', en: 'Travel English', sub: `${TRAVEL.length} سكربت`, body: 'إنت بتقول إيه، هما هيسألوك إيه، والردود المحتملة — مع تمثيل أدوار.' },
  { href: '/drill/', ar: 'تدريب ٥ دقايق', en: '5-minute drill', sub: 'كل يوم', body: 'مفردات مستحقة + نقطة قواعد + سؤال قراءة، في خمس دقايق.' },
];

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">المكتبة</span>
          <h1>مكتبة التدريب</h1>
          <p className="lead">قواعد مشروحة بالعربي، محادثات مواقف حقيقية، قطع قراءة، ومفردات بالنطق — كل حاجة بتتحفظ على جهازك.</p>
        </div>
      </section>
      <section className="section section-tight">
        <div className="shell">
          <div className="topic-grid">
            {CARDS.map((c) => (
              <Link key={c.href} href={c.href} className="topic-card">
                <div className="meta"><span className="badge-lv">{c.sub}</span></div>
                <h3>{c.ar}</h3>
                <p>{c.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
