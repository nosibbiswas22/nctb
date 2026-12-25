import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('books-class6', params);

export default function Page({ params }) {
  return <ContentPage slug="books-class6" params={params} />;
}
