import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('books-secondary', params);

export default function Page({ params }) {
  return <ContentPage slug="books-secondary" params={params} />;
}
