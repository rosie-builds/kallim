import TravelView from '@/components/TravelView';
import { TRAVEL, travelScript } from '@/lib/travel';
export function generateStaticParams() { return TRAVEL.map((t) => ({ slug: t.slug })); }
export function generateMetadata({ params }) {
  const t = travelScript(params.slug);
  return { title: t ? `${t.title.ar} — لما تسافر` : 'Kallim' };
}
export default function Page({ params }) { return <TravelView slug={params.slug} />; }
