import ExamRunner from '@/components/ExamRunner';
import PageHead from '@/components/PageHead';

export const metadata = { title: 'الامتحان التجريبي — كلّم' };

export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead
          eyebrow={{ ar: 'امتحن نفسك', en: 'Test yourself' }}
          ar="امتحان تجريبي لكل مستوى"
          en="A mock exam for every level"
          leadAr="امتحان مؤقت بيتبني من محتوى المستوى نفسه: قواعد، مفردات، قراءة واستخدام. نتيجة فورية بتفصيل لكل مهارة، ومراجعة لكل غلطة."
          leadEn="A timed exam built from the level's own content: grammar, vocabulary, reading and usage. Instant result with a per-skill breakdown and a review of every mistake."
        />
        <div style={{ marginTop: '2rem', maxWidth: '52rem' }}>
          <ExamRunner />
        </div>
      </div>
    </section>
  );
}
