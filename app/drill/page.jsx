import DailyDrill from '@/components/DailyDrill';
import LibraryTabs from '@/components/LibraryTabs';
import PageHead from '@/components/PageHead';
export const metadata = { title: 'تدريب ٥ دقايق — كلّم' };
export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead eyebrow={{ ar: "كل يوم", en: "Every day" }} ar="تدريب ٥ دقايق" en="The 5-minute drill" leadAr="كلمة، نقطة قواعد، وسؤال قراءة — كل يوم حاجة مختلفة، من غير ما تفكر تختار." leadEn="A word, a grammar point and a reading question, different every day." />
        <LibraryTabs />
        <div style={{ marginTop: '2rem', maxWidth: '48rem' }}><DailyDrill /></div>
      </div>
    </section>
  );
}
