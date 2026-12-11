import PronunciationGuide from '@/components/PronunciationGuide';
import LibraryTabs from '@/components/LibraryTabs';
export const metadata = { title: 'دليل النطق — كلّم' };
export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <span className="eyebrow">المكتبة</span>
        <h1>دليل النطق</h1>
        <p className="lead">الأصوات اللي العربي بيلخبطها، أزواج للمقارنة، النبرة والربط — وكل كلمة ليها زرار صوت من المتصفح.</p>
        <LibraryTabs />
        <div style={{ marginTop: '2rem' }}><PronunciationGuide /></div>
      </div>
    </section>
  );
}
