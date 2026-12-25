import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('books-2023', params);

export default function Page({ params }) {
  return <ContentPage slug="books-2023" params={params} />;
}
