import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('curriculum', params);

export default function Page({ params }) {
  return <ContentPage slug="curriculum" params={params} />;
}
