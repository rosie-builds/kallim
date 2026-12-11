import LessonView from '@/components/LessonView';
import { ALL_LESSONS, getLesson } from '@/lib/curriculum';

export function generateStaticParams() {
  return ALL_LESSONS.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }) {
  const lesson = getLesson(params.slug);
  return { title: lesson ? `${lesson.title.ar} — كلّم` : 'Kallim' };
}

export default function LessonPage({ params }) {
  return <LessonView slug={params.slug} />;
}
