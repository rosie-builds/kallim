import Dashboard from '@/components/Dashboard';
import PageHead from '@/components/PageHead';

export const metadata = { title: 'لوحة تقدمي — كلّم' };

export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead
          eyebrow={{ ar: 'ملفي', en: 'My progress' }}
          ar="لوحة تقدمي"
          en="Progress dashboard"
          leadAr="الستريك، هدف اليوم، دقايق الدراسة، إتقان كل مهارة، والدرس اللي بعده — كل ده محسوب من اللي عملته فعلًا على الجهاز."
          leadEn="Your streak, daily goal, minutes studied, per-skill mastery and the next lesson — all computed from what you actually did on this device."
        />
        <div style={{ marginTop: '2rem' }}>
          <Dashboard />
        </div>
      </div>
    </section>
  );
}
