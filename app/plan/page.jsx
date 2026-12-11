import PlanView from '@/components/PlanView';
export const metadata = { title: 'خطتي — كلّم' };
export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <span className="eyebrow">خطة ٣٠ يوم</span>
        <h1>خطتي</h1>
        <p className="lead">كل يوم: نقطة قواعد، محادثة، قطعة قراءة، ومفردات. علّم اليوم لما تخلصه والتقدم بيتحفظ على جهازك.</p>
        <div style={{ marginTop: '2rem' }}><PlanView /></div>
      </div>
    </section>
  );
}
