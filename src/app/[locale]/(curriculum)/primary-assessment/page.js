import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('primary-assessment', params);

export default function Page({ params }) {
  return <ContentPage slug="primary-assessment" params={params} />;
}
