import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects, getProject } from '@/data/projects';
import CaseStudyPage from '@/components/CaseStudyPage';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects[getProject(slug)];
  return p ? { title: p.title, description: `${p.title} — ${p.type}, ${p.year}.` } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const index = getProject(slug);
  if (index < 0) notFound();
  return <CaseStudyPage index={index} />;
}
