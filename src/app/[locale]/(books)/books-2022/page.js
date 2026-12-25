import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('books-2022', params);

export default function Page({ params }) {
  return <ContentPage slug="books-2022" params={params} />;
}
