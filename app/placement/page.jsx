import PlacementTest from '@/components/PlacementTest';
export const metadata = { title: 'اختبار تحديد المستوى — كلّم' };
export default function Page() {
  return (
    <section className="section placement">
      <div className="shell">
        <div style={{ maxWidth: '44rem' }}>
          <span className="eyebrow">اختبار المستوى</span>
          <h1>اعرف مستواك الحقيقي في ٢٠ سؤال</h1>
          <p className="lead">الأسئلة بتصعب وتسهل حسب إجاباتك، والنتيجة A1–C1 بتحليل لكل مهارة، وبعدها خطة ٣٠ يوم على مقاسك.</p>
        </div>
        <div style={{ marginTop: '2rem', maxWidth: '44rem' }}>
          <PlacementTest />
        </div>
      </div>
    </section>
  );
}
