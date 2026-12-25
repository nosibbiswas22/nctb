'use client';
import { useLocale } from 'next-intl';
import english from './content-en.json';

// Translates data (notices, page text) that is stored in Bangla. UI labels belong in messages/*.json.
export default function useContentText() {
  const locale = useLocale();
  return (text) => {
    if (locale !== 'en' || typeof text !== 'string') return text;
    const key = text.trim();
    return english[key] ? text.replace(key, english[key]) : text;
  };
}
