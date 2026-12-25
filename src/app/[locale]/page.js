import { setRequestLocale } from 'next-intl/server';
import Home from '@/components/home/Home';

export default async function Page({ params }) {
  setRequestLocale((await params).locale);
  return <Home />;
}
