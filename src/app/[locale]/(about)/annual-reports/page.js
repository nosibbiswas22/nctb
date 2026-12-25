import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('annual-reports', params);

export default function Page({ params }) {
  return <ContentPage slug="annual-reports" params={params} />;
}
