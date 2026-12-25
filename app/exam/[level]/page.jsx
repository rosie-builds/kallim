import ExamRunner from '@/components/ExamRunner';
import PageHead from '@/components/PageHead';
import { LEVELS, getLevel } from '@/lib/curriculum';

export function generateStaticParams() {
  return LEVELS.map((l) => ({ level: l.id }));
}

export function generateMetadata({ params }) {
  const level = getLevel(params.level);
  const cefr = level ? level.cefr : '';
  return { title: `امتحان ${cefr} — كلّم` };
}

export default function Page({ params }) {
  const level = getLevel(params.level);
  const cefr = level ? level.cefr : 'A1';
  return (
    <section className="section">
      <div className="shell">
        <PageHead
          eyebrow={{ ar: 'امتحان المستوى', en: 'Level exam' }}
          ar={`امتحان ${cefr}`}
          en={`The ${cefr} exam`}
          leadAr="١٥ دقيقة، ١٥ سؤال، والنتيجة بتتحفظ على جهازك. ٧٠٪ أو أكتر بتفتح شهادة المستوى."
          leadEn="Fifteen minutes, fifteen questions, saved on your device. 70% or more unlocks the level certificate."
        />
        <div style={{ marginTop: '2rem', maxWidth: '52rem' }}>
          <ExamRunner levelId={params.level} />
        </div>
      </div>
    </section>
  );
}
