import CourseDetail from '@/components/CourseDetail';
import { LEVELS, getLevel } from '@/lib/curriculum';

export function generateStaticParams() {
  return LEVELS.map((l) => ({ level: l.id }));
}

export function generateMetadata({ params }) {
  const level = getLevel(params.level);
  return { title: level ? `${level.cefr} ${level.name.ar} — كلّم` : 'Kallim' };
}

export default function CoursePage({ params }) {
  return <CourseDetail levelId={params.level} />;
}
