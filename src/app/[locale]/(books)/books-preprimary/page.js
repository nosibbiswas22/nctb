import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('books-preprimary', params);

export default function Page({ params }) {
  return <ContentPage slug="books-preprimary" params={params} />;
}
