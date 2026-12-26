import { PageShell } from '@/components/layout/Layout';
import BookReader from '@/components/reader/BookReader';

// Local PDF in the public folder, served same-origin so the reader can fetch it
const SRC = '/Bangla%20combine%20_compressed.pdf';

export default function Page() {
  return (
    <PageShell title="আমার বাংলা বই" intro="৩ শ্রেণি, শিক্ষাবর্ষ ২০২৬">
      <div className="wrap bn-all">
        <BookReader src={SRC} title="আমার বাংলা বই" downloadUrl={SRC} />
      </div>
    </PageShell>
  );
}
