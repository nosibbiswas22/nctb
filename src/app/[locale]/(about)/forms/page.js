import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('forms', params);

export default function Page({ params }) {
  return <ContentPage slug="forms" params={params} />;
}
