import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('curriculum-higher', params);

export default function Page({ params }) {
  return <ContentPage slug="curriculum-higher" params={params} />;
}
