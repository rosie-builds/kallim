import PronunciationGuide from '@/components/PronunciationGuide';
import LibraryTabs from '@/components/LibraryTabs';
import PageHead from '@/components/PageHead';
export const metadata = { title: 'دليل النطق — كلّم' };
export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead eyebrow={{ ar: "المكتبة", en: "Library" }} ar="دليل النطق" en="Pronunciation guide" leadAr="الأصوات اللي العربي بيلخبطها، أزواج للمقارنة، النبرة والربط — وكل كلمة ليها زرار صوت من المتصفح." leadEn="The sounds Arabic speakers mix up, minimal pairs, stress and linking, with browser audio." />
        <LibraryTabs />
        <div style={{ marginTop: '2rem' }}><PronunciationGuide /></div>
      </div>
    </section>
  );
}
