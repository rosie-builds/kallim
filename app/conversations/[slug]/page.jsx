import ConversationView from '@/components/ConversationView';
import { CONVERSATIONS, conversation } from '@/lib/conversations';

export function generateStaticParams() {
  return CONVERSATIONS.map((c) => ({ slug: c.slug }));
}
export function generateMetadata({ params }) {
  const c = conversation(params.slug);
  return { title: c ? `${c.title.ar} — محادثات كلّم` : 'Kallim' };
}
export default function Page({ params }) {
  return <ConversationView slug={params.slug} />;
}
