import VocabTrainer from '@/components/VocabTrainer';
import LibraryTabs from '@/components/LibraryTabs';
export const metadata = { title: 'المفردات — كلّم' };
export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <span className="eyebrow">المكتبة</span>
        <h1>باني المفردات</h1>
        <p className="lead">بطاقات بمراجعة متباعدة: الكلمة ترجعلك قبل ما تنساها، واللي بتغلط فيها ترجع بسرعة.</p>
        <LibraryTabs />
        <div style={{ marginTop: '2rem', maxWidth: '52rem' }}><VocabTrainer /></div>
      </div>
    </section>
  );
}
