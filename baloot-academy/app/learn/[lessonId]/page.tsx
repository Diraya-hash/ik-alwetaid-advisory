import { notFound } from 'next/navigation';
import { getLesson, lessons } from '@/content/lessons';
import { LessonView } from './LessonView';

export function generateStaticParams() {
  return lessons.map((l) => ({ lessonId: l.id }));
}

export function generateMetadata({ params }: { params: { lessonId: string } }) {
  const l = getLesson(params.lessonId);
  return { title: l ? `${l.title} | تعلّم البلوت` : 'تعلّم البلوت' };
}

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  if (!getLesson(params.lessonId)) notFound();
  return <LessonView lessonId={params.lessonId} />;
}
