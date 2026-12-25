import Certificate from '@/components/Certificate';
import PageHead from '@/components/PageHead';

export const metadata = { title: 'الشهادة — كلّم' };

export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <div className="no-print">
          <PageHead
            eyebrow={{ ar: 'إنجازك', en: 'Your progress' }}
            ar="شهادة إتمام"
            en="Certificate of completion"
            leadAr="اكتب اسمك، اختار المستوى اللي خلصته أو نجحت في امتحانه، واطبعها أو حمّلها صورة. كلها بتتولد على جهازك — مفيش سيرفر."
            leadEn="Add your name, pick the level you finished or passed, then print it or download it as an image. It is generated on your device — no server."
          />
        </div>
        <div style={{ marginTop: '2rem' }}>
          <Certificate />
        </div>
      </div>
    </section>
  );
}
