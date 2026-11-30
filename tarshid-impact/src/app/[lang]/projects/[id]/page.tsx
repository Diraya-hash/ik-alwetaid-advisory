import { notFound } from 'next/navigation';
import { PROJECTS, PROJECT_MAP } from '@/data/projects';
import type { Lang } from '@/data/types';
import { ProjectDetail } from '@/components/ProjectDetail';

export function generateStaticParams() {
  return (['en', 'ar'] as Lang[]).flatMap((lang) => PROJECTS.map((p) => ({ lang, id: p.id })));
}

export function generateMetadata({ params }: { params: { lang: Lang; id: string } }) {
  const p = PROJECT_MAP[params.id];
  return { title: p ? `${p.name[params.lang]} | TARSHID Impact & Legacy` : 'Project' };
}

export default function Page({ params }: { params: { lang: Lang; id: string } }) {
  if (!PROJECT_MAP[params.id]) notFound();
  return <ProjectDetail id={params.id} />;
}
