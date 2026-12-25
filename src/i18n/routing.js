import { defineRouting } from 'next-intl/routing';

// Bangla keeps the old URLs (/books); English lives under /en/books
export const routing = defineRouting({ locales: ['bn', 'en'], defaultLocale: 'bn', localePrefix: 'as-needed', localeDetection: false });
