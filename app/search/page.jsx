import SearchPanel from '@/components/SearchPanel';
import PageHead from '@/components/PageHead';

export const metadata = { title: 'البحث — كلّم' };

export default function Page() {
  return (
    <section className="section">
      <div className="shell">
        <PageHead
          eyebrow={{ ar: 'بحث', en: 'Search' }}
          ar="دوّر في كل المحتوى"
          en="Search everything"
          leadAr="دروس، كلمات، محادثات، قطع قراءة، قواعد، وسكربتات سفر — في بحث واحد."
          leadEn="Lessons, words, conversations, readings, grammar and travel scripts — in one search."
        />
        <div style={{ marginTop: '2rem', maxWidth: '52rem' }}>
          <SearchPanel />
        </div>
      </div>
    </section>
  );
}
