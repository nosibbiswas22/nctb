import { notFound } from 'next/navigation';
import { pages } from '@/data/pages';
import { PageShell } from '@/components/Layout';
import Content from '@/components/Content';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));
export async function generateMetadata({ params }) {
  return { title: pages[(await params).slug]?.title };
}

export default async function Page({ params }) {
  const page = pages[(await params).slug];
  if (!page) notFound();
  return <PageShell title={page.title} intro={page.intro}><Content nodes={page.content} /></PageShell>;
}
