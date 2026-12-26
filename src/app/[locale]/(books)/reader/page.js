import { getTranslations } from 'next-intl/server';
import { PageShell } from '@/components/layout/Layout';
import { findBookById } from '@/repositories/books';
import BookReader from '@/components/reader/BookReader';
import { toBanglaDigits as bn } from '@/lib/digits';

// Mirrors useBookText().bookClass so the hero reads the same as the book cards
const classLabel = (cls, en) => {
  if (cls === 0) return en ? 'Pre-primary' : 'প্রাক-প্রাথমিক';
  if (cls === 9) return en ? 'Classes 9–10' : 'নবম-দশম শ্রেণি';
  if (cls === 11) return en ? 'Classes 11–12' : 'একাদশ-দ্বাদশ শ্রেণি';
  return en ? `Class ${cls}` : `${bn(cls)} শ্রেণি`;
};

export default async function Page({ params, searchParams }) {
  const { id } = await searchParams;
  const { locale } = await params;
  const book = await findBookById(id);
  const t = await getTranslations('ui');
  const en = locale === 'en';
  const meta = book && `${classLabel(book.cls, en)}, ${en ? `Academic year ${book.year}` : `শিক্ষাবর্ষ ${bn(book.year)}`}`;
  return (
    <PageShell title={book?.name || t('noBook')} intro={meta}>
      {book && (
        <div className="wrap bn-all">
          <BookReader
            key={book.id}
            src={`/api/pdf?id=${book.id}`}
            title={book.name}
            downloadUrl={`https://drive.google.com/uc?export=download&id=${book.id}`}
            previewUrl={`https://drive.google.com/file/d/${book.id}/preview`}
          />
        </div>
      )}
    </PageShell>
  );
}
