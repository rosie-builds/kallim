import DailyDrill from '@/components/DailyDrill';
import LibraryTabs from '@/components/LibraryTabs';
export const metadata = { title: 'تدريب ٥ دقايق — كلّم' };
export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <span className="eyebrow">كل يوم</span>
        <h1>تدريب ٥ دقايق</h1>
        <p className="lead">كلمة، نقطة قواعد، وسؤال قراءة — كل يوم حاجة مختلفة، من غير ما تفكر تختار.</p>
        <LibraryTabs />
        <div style={{ marginTop: '2rem', maxWidth: '48rem' }}><DailyDrill /></div>
      </div>
    </section>
  );
}
