import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('eservices', params);

export default function Page({ params }) {
  return <ContentPage slug="eservices" params={params} />;
}
