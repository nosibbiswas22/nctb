import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('emergency', params);

export default function Page({ params }) {
  return <ContentPage slug="emergency" params={params} />;
}
