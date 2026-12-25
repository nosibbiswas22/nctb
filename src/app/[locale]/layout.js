import '../globals.css';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Providers from '@/components/common/Providers';
import SiteDataProvider from '@/components/common/SiteData';
import { Header, Footer } from '@/components/layout/Layout';
import Chat from '@/components/chat/Chat';
import { getNotices } from '@/repositories/notices';
import { getLinkGroups } from '@/repositories/links';

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: (await params).locale, namespace: 'meta' });
  return { title: { default: t('title'), template: `%s | ${t('short')}` }, description: t('description'), icons: { icon: 'https://nctb.gov.bd/site-assets/images/logo.png' } };
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [notices, linkGroups] = await Promise.all([getNotices(), getLinkGroups()]);
  const links = linkGroups.flatMap((group) => group.links);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&display=swap" /></head>
      <body>
        <NextIntlClientProvider>
          <Providers>
            <SiteDataProvider value={{ notices, linkGroups, links }}>
              <Header />{children}<Footer /><Chat />
            </SiteDataProvider>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
