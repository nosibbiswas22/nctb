import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { PageShell } from '@/components/layout/Layout';
import SiteDataProvider from '@/components/common/SiteData';
import Content from './Content';
import { getPage } from '@/repositories/pages';
import { getBooks } from '@/repositories/books';
import english from '@/i18n/content-en.json';

export async function contentMetadata(slug, params) {
  const { locale } = await params;
  const title = (await getPage(slug))?.title;
  return { title: locale === 'en' ? english[title] ?? title : title };
}

export default async function ContentPage({ slug, params }) {
  setRequestLocale((await params).locale);
  const page = await getPage(slug);
  if (!page) notFound();
  const books = JSON.stringify(page.content).includes('data-books') ? await getBooks() : [];
  return (
    <SiteDataProvider value={{ books }}>
      <PageShell title={page.title} intro={page.intro}><Content nodes={page.content} /></PageShell>
    </SiteDataProvider>
  );
}
