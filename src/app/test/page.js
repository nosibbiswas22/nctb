import BookReader from "@/components/BookReader";
import { PageShell } from "@/components/Layout";

export default function TestPage() {
  return (
    <main>
      <PageShell title={"আমার বাংলা বই"}>
        <div className="wrap">
          <BookReader src="/demo.pdf" title="Demo book" />
        </div>
      </PageShell>
    </main>
  );
}
