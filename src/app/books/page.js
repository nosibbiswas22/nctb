import { PageShell } from '@/components/Layout';
import BookBrowser from '@/components/Books';

export const metadata = { title: 'পাঠ্যপুস্তক' };

export default async function Page({ searchParams }) {
  const value = (await searchParams).class;
  const initial = value === undefined ? 1 : Math.min(Math.max(Number(value) || 0, 0), 12);
  return <PageShell title="পাঠ্যপুস্তক"><BookBrowser key={initial} initialClass={initial} /></PageShell>;
}
