import GrammarTopicView from '@/components/GrammarTopicView';
import { GRAMMAR, grammarTopic } from '@/lib/grammar';

export function generateStaticParams() {
  return GRAMMAR.map((g) => ({ slug: g.slug }));
}
export function generateMetadata({ params }) {
  const g = grammarTopic(params.slug);
  return { title: g ? `${g.title.ar} — قواعد كلّم` : 'Kallim' };
}
export default function Page({ params }) {
  return <GrammarTopicView slug={params.slug} />;
}
