import { PageShell } from '@/components/Layout';
import { books } from '@/data/books';
import BookReader from '@/components/BookReader';

export default async function Page({ searchParams }) {
  const { id } = await searchParams;
  const book = books.find((b) => b.id === id);
  return (
    <PageShell title={book?.name || 'কোনো বই বেছে নেওয়া হয়নি।'}>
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
