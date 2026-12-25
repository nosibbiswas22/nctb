import { PageShell } from '@/components/layout/Layout';
import BookBrowser from '@/components/books/Books';
import { getBooks } from '@/repositories/books';

export default async function Page({ searchParams }) {
  const value = (await searchParams).class;
  const initial = value === undefined ? 1 : Math.min(Math.max(Number(value) || 0, 0), 12);
  return <PageShell title="পাঠ্যপুস্তক"><BookBrowser key={initial} books={await getBooks()} initialClass={initial} /></PageShell>;
}
