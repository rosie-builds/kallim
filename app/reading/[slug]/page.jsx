import ReadingView from '@/components/ReadingView';
import { READINGS, reading } from '@/lib/reading';

export function generateStaticParams() {
  return READINGS.map((r) => ({ slug: r.slug }));
}
export function generateMetadata({ params }) {
  const r = reading(params.slug);
  return { title: r ? `${r.title.ar} — قراءة كلّم` : 'Kallim' };
}
export default function Page({ params }) {
  return <ReadingView slug={params.slug} />;
}
