import PageHead from '@/components/PageHead';
import PlacementTest from '@/components/PlacementTest';
export const metadata = { title: 'اختبار تحديد المستوى — كلّم' };
export default function Page() {
  return (
    <section className="section placement">
      <div className="shell">
        <div style={{ maxWidth: '44rem' }}>
          <PageHead eyebrow={{ ar: "اختبار المستوى", en: "Placement test" }} ar="اعرف مستواك الحقيقي في ٢٠ سؤال" en="Find your real level in 20 questions" leadAr="الأسئلة بتصعب وتسهل حسب إجاباتك، والنتيجة A1–C1 بتحليل لكل مهارة، وبعدها خطة ٣٠ يوم على مقاسك." leadEn="Questions get harder or easier as you answer. You get a CEFR level, a skill breakdown, and a 30-day plan." />
        </div>
        <div style={{ marginTop: '2rem', maxWidth: '44rem' }}>
          <PlacementTest />
        </div>
      </div>
    </section>
  );
}
