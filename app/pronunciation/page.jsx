import PronunciationGuide from '@/components/PronunciationGuide';
import SpeechPractice from '@/components/SpeechPractice';
import LibraryTabs from '@/components/LibraryTabs';
import PageHead from '@/components/PageHead';
import { PRACTICE } from '@/lib/pronunciation';

export const metadata = { title: 'النطق والتدريب بالميكروفون — كلّم' };

export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead
          eyebrow={{ ar: 'المكتبة', en: 'Library' }}
          ar="النطق"
          en="Pronunciation"
          leadAr="اتكلم في المايك، والمنصة بتقارن اللي اتقال بالجملة كلمة بكلمة وتديك سكور. وبعدها الأصوات اللي العربي بيلخبطها، أزواج للمقارنة، والنبرة."
          leadEn="Speak into the mic and the site compares what it heard with the sentence, word by word, and scores it. Below: the sounds Arabic speakers mix up, minimal pairs and stress."
        />
        <LibraryTabs />

        <div className="practice-wrap" style={{ marginTop: '2rem' }}>
          <div className="practice-intro">
            <span className="eyebrow">تدريب بالميكروفون</span>
            <h2 className="section-title sm">قول الجملة… وشوف السكور</h2>
            <p className="muted small">
              المتصفح بيسمعك ويرجع نص، وإحنا بنقارن كلمة بكلمة. المايك بيشتغل في Chrome وSafari وEdge. لو المتصفح مش داعم، تقدر تكتب اللي قلته ونقارن برضه.
            </p>
          </div>
          <SpeechPractice sentences={PRACTICE} />
        </div>

        <div className="practice-divider" />

        <div style={{ marginTop: '1rem' }}>
          <PronunciationGuide />
        </div>
      </div>
    </section>
  );
}
