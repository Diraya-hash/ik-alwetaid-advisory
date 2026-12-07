import { notFound } from 'next/navigation';
import { getQuiz, quizzes } from '@/content/quizzes';
import { getLesson } from '@/content/lessons';
import { QuizView } from './QuizView';

export function generateStaticParams() {
  return quizzes.map((q) => ({ lessonId: q.lessonId }));
}

export function generateMetadata({ params }: { params: { lessonId: string } }) {
  const l = getLesson(params.lessonId);
  return { title: l ? `اختبار: ${l.title} | تعلّم البلوت` : 'تعلّم البلوت' };
}

export default function QuizPage({ params }: { params: { lessonId: string } }) {
  if (!getQuiz(params.lessonId)) notFound();
  return <QuizView lessonId={params.lessonId} />;
}
