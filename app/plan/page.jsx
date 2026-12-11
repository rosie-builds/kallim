import PlanView from '@/components/PlanView';
import PageHead from '@/components/PageHead';
export const metadata = { title: 'خطتي — كلّم' };
export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead eyebrow={{ ar: "خطة ٣٠ يوم", en: "30-day plan" }} ar="خطتي" en="My plan" leadAr="كل يوم: نقطة قواعد، محادثة، قطعة قراءة، ومفردات. علّم اليوم لما تخلصه والتقدم بيتحفظ على جهازك." leadEn="Grammar, a conversation, a reading and vocabulary each day. Tick a day when you finish it." />
        <div style={{ marginTop: '2rem' }}><PlanView /></div>
      </div>
    </section>
  );
}
