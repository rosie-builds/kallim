import VocabTrainer from '@/components/VocabTrainer';
import LibraryTabs from '@/components/LibraryTabs';
import PageHead from '@/components/PageHead';
export const metadata = { title: 'المفردات — كلّم' };
export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead eyebrow={{ ar: "المكتبة", en: "Library" }} ar="باني المفردات" en="Vocabulary builder" leadAr="بطاقات بمراجعة متباعدة: الكلمة ترجعلك قبل ما تنساها، واللي بتغلط فيها ترجع بسرعة." leadEn="Spaced repetition flashcards: words return before you forget, mistakes return faster." />
        <LibraryTabs />
        <div style={{ marginTop: '2rem', maxWidth: '52rem' }}><VocabTrainer /></div>
      </div>
    </section>
  );
}
