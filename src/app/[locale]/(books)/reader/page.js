import { getTranslations } from 'next-intl/server';
import { PageShell } from '@/components/layout/Layout';
import { findBookById } from '@/repositories/books';
import BookReader from '@/components/reader/BookReader';

export default async function Page({ searchParams }) {
  const { id } = await searchParams;
  const book = await findBookById(id);
  const t = await getTranslations('ui');
  return (
    <PageShell title={book?.name || t('noBook')}>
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
