import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('books-2024', params);

export default function Page({ params }) {
  return <ContentPage slug="books-2024" params={params} />;
}
