import './globals.css';
import Providers from '@/components/Providers';
import { Header, Footer } from '@/components/Layout';
import Chat from '@/components/Chat';

export const metadata = {
  title: { default: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি)', template: '%s | এনসিটিবি' },
  description: 'আপনার শ্রেণির বই, শিক্ষাক্রম, নোটিশ এবং অন্যান্য প্রয়োজনীয় তথ্য খুঁজুন।',
  icons: { icon: 'https://nctb.gov.bd/site-assets/images/logo.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&display=swap" /></head>
      <body><Providers><Header />{children}<Footer /><Chat /></Providers></body>
    </html>
  );
}
