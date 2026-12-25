import ReviewSession from '@/components/ReviewSession';
import PageHead from '@/components/PageHead';
import LibraryTabs from '@/components/LibraryTabs';

export const metadata = { title: 'مراجعة المفردات — كلّم' };

export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead
          eyebrow={{ ar: 'كل يوم', en: 'Every day' }}
          ar="مراجعة المفردات"
          en="Vocabulary review"
          leadAr="طابور مراجعة حقيقي: البطاقة اللي تغلط فيها ترجع بعد ١٠ دقايق، واللي تعرفها المسافة بتزيد. كل حاجة بتتخزن على جهازك."
          leadEn="A real review queue: missed cards come back in ten minutes, known ones move further out. Everything is stored on your device."
        />
        <LibraryTabs />
        <div style={{ marginTop: '2rem', maxWidth: '48rem' }}>
          <ReviewSession />
        </div>
      </div>
    </section>
  );
}
