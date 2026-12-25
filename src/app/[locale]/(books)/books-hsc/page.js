import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('books-hsc', params);

export default function Page({ params }) {
  return <ContentPage slug="books-hsc" params={params} />;
}
